// src/components/ui/ArrowIcon.tsx
interface ArrowIconProps {
  className?: string;
}

// simple horizontal arrow that nudges right on hover — use inside a `group` link/button
export default function ArrowIcon({ className = "h-4 w-4" }: ArrowIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block shrink-0 transition-transform duration-300 ease-out group-hover:-rotate-45 ${className}`}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
