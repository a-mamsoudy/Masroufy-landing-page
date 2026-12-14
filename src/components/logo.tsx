import { useId } from "react";
import { logoInner } from "@/components/logo-art";

/**
 * Masroufy mark (same as the mobile app icon): a rounded M folded like a banknote, with a silver dinar
 * (olive and wheat around a big 1) dropping into it. The drawing is in logo-art.ts.
 */
export function LogoMark({ size = 32 }: { size?: number }) {
  const prefix = `ml${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  // The drawing is our own fixed text (no user input), so writing it in directly is safe.
  return <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" dangerouslySetInnerHTML={{ __html: logoInner(prefix) }} />;
}

export function Logo({ href = "#top" }: { href?: string }) {
  return (
    <a href={href} className="inline-flex min-h-11 items-center gap-2.5 text-ink">
      <LogoMark />
      <span className="text-xl font-semibold tracking-[-0.01em]">Masroufy</span>
    </a>
  );
}
