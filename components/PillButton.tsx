import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "dark" | "light" | "outline";
  full?: boolean;
  external?: boolean;
  className?: string;
};

export function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={`transition-transform duration-300 group-hover:translate-x-0.5 ${className}`}
      aria-hidden
    >
      <path d="m4.5 2.5 3.5 3.5-3.5 3.5" />
    </svg>
  );
}

const styles = {
  dark: "bg-ink text-cream hover:bg-ink/85",
  light: "bg-cream text-ink hover:bg-white",
  outline: "border border-ink/80 text-ink hover:bg-ink hover:text-cream",
};

export default function PillButton({ href, children, variant = "dark", full, external, className = "" }: Props) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.9rem] font-medium tracking-tight transition-colors duration-300 ${styles[variant]} ${full ? "w-full" : ""} ${className}`;
  const isExternal = external ?? (/^https?:/.test(href) || href.startsWith("/docs/"));
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {children}
        <Chevron />
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      <Chevron />
    </Link>
  );
}
