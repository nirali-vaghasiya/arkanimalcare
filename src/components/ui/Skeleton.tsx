// src/components/ui/Skeleton.tsx
export default function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`animate-pulse rounded-md bg-border/60 ${className}`} />;
}
