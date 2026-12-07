import type { Project, SocialLink } from "@/data/types";

type CmsRecord = Record<string, unknown>;

const REVALIDATE_SECONDS = 60;

function getApiBaseUrl() {
  const configuredUrl = process.env.CMS_API_URL?.trim();
  if (!configuredUrl) {
    throw new Error("CMS_API_URL is required to fetch CMS content.");
  }

  let url: URL;
  try {
    url = new URL(configuredUrl);
  } catch {
    throw new Error("CMS_API_URL must be an absolute URL.");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("CMS_API_URL must use HTTP or HTTPS.");
  }

  const path = url.pathname.replace(/\/+$/, "");
  if (!path.endsWith("/api")) {
    url.pathname = `${path}/api`;
  }

  return url.toString().replace(/\/+$/, "");
}

function isRecord(value: unknown): value is CmsRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function collectionFromPayload(payload: unknown, name: string): unknown[] {
  if (payload === null) return [];
  if (Array.isArray(payload)) return payload;
  if (!isRecord(payload)) {
    throw new Error(`CMS ${name} response must be an array or an object containing an array.`);
  }

  for (const key of [name, "data", "items", "docs"]) {
    const value = payload[key];
    if (Array.isArray(value)) return value;
    if (value === null && (key === name || key === "data")) return [];
    if (isRecord(value)) {
      for (const nestedKey of [name, "items", "docs"]) {
        if (Array.isArray(value[nestedKey])) return value[nestedKey];
      }
    }
  }

  throw new Error(`CMS ${name} response does not contain a collection array.`);
}

export async function fetchCmsCollection(name: "projects" | "socialLinks") {
  const url = `${getApiBaseUrl()}/${name}`;
  const token = process.env.CMS_API_TOKEN?.trim();
  const response = await fetch(url, {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error(`CMS request failed for ${name}: ${response.status} ${response.statusText}.`);
  }

  const body = await response.text();
  if (body.trim() === "") return [];
  if (/^\s*<(?:!doctype\s+html|html)\b/i.test(body)) {
    throw new Error(
      `CMS ${name} returned HTML instead of JSON. Check that CMS_API_URL points to the CMS host or its /api base.`,
    );
  }

  const payload: unknown = JSON.parse(body);
  return collectionFromPayload(payload, name);
}

function requiredText(record: CmsRecord, field: string, collection: string) {
  const value = record[field];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`CMS ${collection} entry is missing required text field "${field}".`);
  }
  return value.trim();
}

function optionalText(value: unknown, field: string): string | null {
  if (value === undefined || value === null || value === "") return null;
  if (typeof value !== "string") {
    throw new Error(`CMS field "${field}" must be a string.`);
  }
  return value.trim() || null;
}

function textList(value: unknown, field: string): string[] {
  if (value === undefined || value === null || value === "") return [];
  if (typeof value !== "string") {
    throw new Error(`CMS field "${field}" must be a string.`);
  }
  return value
    .replace(/<\/(p|li|div|h[1-6])\s*>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function technologiesList(value: unknown): string[] {
  if (value === undefined || value === null || value === "") return [];
  if (typeof value !== "string") {
    throw new Error('CMS field "technologies" must be a string.');
  }
  return value
    .split(/[,\r\n]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function booleanValue(value: unknown, field: string): boolean {
  if (value === undefined || value === null || value === "") return false;
  if (value === true || value === "true" || value === 1) return true;
  if (value === false || value === "false" || value === 0) return false;
  throw new Error(`CMS field "${field}" must be a boolean.`);
}

function optionalNumber(value: unknown, field: string): number | null {
  if (value === undefined || value === null || value === "") return null;
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  throw new Error(`CMS field "${field}" must be a valid number.`);
}

function isSocialIcon(value: string): value is SocialLink["icon"] {
  return value === "mail" || value === "github" || value === "linkedin" || value === "instagram";
}

function coverUrl(value: unknown): string {
  const image = typeof value === "string"
    ? value
    : isRecord(value)
      ? optionalText(value.url, "cover.url") ??
        optionalText(value.src, "cover.src") ??
        optionalText(value.path, "cover.path")
      : null;

  if (!image) {
    throw new Error('CMS projects entry is missing a usable "cover" image URL.');
  }

  if (/^https?:\/\//i.test(image)) return image;
  return new URL(image, `${new URL(getApiBaseUrl()).origin}/`).toString();
}

function detailRows(value: unknown, field: string, label: string) {
  return textList(value, field).map((line, index) => {
    const separator = line.indexOf("|");
    if (separator < 0) {
      return { title: `${label} ${String(index + 1).padStart(2, "0")}`, detail: line };
    }

    const title = line.slice(0, separator).trim();
    const detail = line.slice(separator + 1).trim();
    return {
      title: title || `${label} ${String(index + 1).padStart(2, "0")}`,
      detail,
    };
  });
}

function projectLinks(value: unknown) {
  return textList(value, "links").map((line, index) => {
    const separator = line.indexOf("|");
    const label = separator < 0 ? `Link ${String(index + 1).padStart(2, "0")}` : line.slice(0, separator).trim();
    const href = separator < 0 ? line : line.slice(separator + 1).trim();
    return {
      label: label || `Link ${String(index + 1).padStart(2, "0")}`,
      href: optionalText(href, "links.href"),
    };
  });
}

export function parseCmsProject(value: unknown): Project {
  if (!isRecord(value)) {
    throw new Error("CMS projects collection contains an invalid entry.");
  }

  return {
    slug: requiredText(value, "slug", "projects"),
    title: requiredText(value, "title", "projects"),
    category: requiredText(value, "category", "projects"),
    summary: requiredText(value, "summary", "projects"),
    status: requiredText(value, "status", "projects"),
    year: optionalNumber(value.year, "year"),
    technologies: technologiesList(value.technologies),
    cover: coverUrl(value.cover),
    featured: booleanValue(value.featured, "featured"),
    placeholder: booleanValue(value.placeholder, "placeholder"),
    overview: textList(value.overview, "overview"),
    problem: textList(value.problem, "problem"),
    objectives: textList(value.objectives, "objectives"),
    architecture: textList(value.architecture, "architecture"),
    contribution: textList(value.contribution, "contribution"),
    decisions: detailRows(value.decisions, "decisions", "Decision"),
    challenges: detailRows(value.challenges, "challenges", "Challenge"),
    results: textList(value.results, "results"),
    links: projectLinks(value.links),
  };
}

export function parseCmsSocialLink(value: unknown): SocialLink {
  if (!isRecord(value)) {
    throw new Error("CMS socialLinks collection contains an invalid entry.");
  }

  const icon = requiredText(value, "icon", "socialLinks");
  if (!isSocialIcon(icon)) {
    throw new Error(`CMS socialLinks entry has unsupported icon "${icon}".`);
  }

  return {
    label: requiredText(value, "label", "socialLinks"),
    href: optionalText(value.href, "socialLinks.href"),
    icon,
  };
}

export async function getCmsProjects() {
  const entries = await fetchCmsCollection("projects");
  return entries.map(parseCmsProject);
}

export async function getCmsSocialLinks() {
  const entries = await fetchCmsCollection("socialLinks");
  return entries.map(parseCmsSocialLink);
}
