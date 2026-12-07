import { PageTransition } from "@/components/layout/PageTransition";

/**
 * Template remounts on every route change, which drives the subtle
 * page-enter transition (350–500ms per the motion spec).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
