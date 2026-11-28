import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "accent" | "ghost" | "light";

const styles: Record<Variant, string> = {
  primary:
    "bg-ink-900 text-sand-50 hover:bg-accent-600 border border-transparent shadow-[0_18px_40px_-24px_rgba(10,37,64,0.9)]",
  accent: "bg-accent-600 text-white hover:bg-accent-700 border border-transparent",
  ghost:
    "border border-ink-900/20 text-ink-900 hover:border-accent-500 hover:text-accent-700 bg-transparent",
  light:
    "border border-white/30 text-white hover:border-accent-300 hover:bg-white/10 bg-white/5",
};

export function ActionLink({
  href,
  children,
  variant = "primary",
  withArrow = true,
  external = false,
  className = "",
  icon,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  withArrow?: boolean;
  external?: boolean;
  className?: string;
  icon?: ReactNode;
}) {
  const content = (
    <>
      {icon}
      <span>{children}</span>
      {withArrow ? (
        external ? (
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        ) : (
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        )
      ) : null}
    </>
  );

  const base =
    "group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-[0.9rem] font-semibold transition-all duration-300 focus-visible:outline-offset-4";

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${styles[variant]} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={`${base} ${styles[variant]} ${className}`}>
      {content}
    </Link>
  );
}
