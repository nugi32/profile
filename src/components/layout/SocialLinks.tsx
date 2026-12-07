import { Mail, Github, Linkedin, Instagram } from "lucide-react";
import { getCmsSocialLinks } from "@/lib/cms";
import { Pending } from "@/components/ui/Pending";

const ICONS = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
} as const;

/**
 * Social link row. Slots whose href is still null render a dashed
 * "pending" placeholder instead of an invented URL.
 */
export async function SocialLinks({ className }: { className?: string }) {
  const socialLinks = await getCmsSocialLinks();

  return (
    <ul className={`flex flex-col gap-2.5 ${className ?? ""}`}>
      {socialLinks.map((social) => {
        const Icon = ICONS[social.icon];
        if (!social.href) {
          return (
            <li key={social.label} className="flex items-center gap-2.5">
              <Icon size={14} className="text-muted/70" aria-hidden />
              <Pending label={social.label} />
            </li>
          );
        }
        const isMail = social.icon === "mail";
        return (
          <li key={social.label}>
            <a
              href={
                isMail && !social.href.startsWith("mailto:")
                  ? `mailto:${social.href}`
                  : social.href
              }
              target={isMail ? undefined : "_blank"}
              rel={isMail ? undefined : "noopener noreferrer"}
              className="inline-flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-accent"
            >
              <Icon size={14} aria-hidden />
              {social.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
