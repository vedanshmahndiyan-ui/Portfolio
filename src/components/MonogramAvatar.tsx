import { siteConfig } from "@/config/site";

interface MonogramAvatarProps {
  size?: "sm" | "lg";
}

export function MonogramAvatar({ size = "sm" }: MonogramAvatarProps) {
  const isLarge = size === "lg";
  const dimensions = isLarge ? "h-16 w-16 rounded-xl" : "h-9 w-9 rounded-lg";
  const textSize = isLarge ? "text-xl" : "text-xs";

  return (
    <span
      role="img"
      aria-label={siteConfig.avatar.alt}
      className={`border-border-strong bg-surface text-accent relative inline-flex shrink-0 items-center justify-center border font-mono font-semibold tracking-wider select-none ${dimensions} ${textSize}`}
    >
      <span
        aria-hidden="true"
        className="border-accent/60 absolute -top-0.5 -left-0.5 h-2 w-2 border-t-2 border-l-2"
      />
      <span
        aria-hidden="true"
        className="border-accent/60 absolute -right-0.5 -bottom-0.5 h-2 w-2 border-r-2 border-b-2"
      />
      {siteConfig.monogram}
    </span>
  );
}
