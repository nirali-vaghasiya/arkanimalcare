// src/components/ui/SocialIcon.tsx
export type SocialPlatform = "facebook" | "instagram" | "tiktok" | "youtube";

const ICON_PATHS: Record<SocialPlatform, React.ReactNode> = {
  facebook: (
    <path d="M13.5 9H15V6.5h-1.5C11.57 6.5 10 8.07 10 10v1.5H8V14h2v6h2.5v-6H14.5l.5-2.5h-3V10c0-.55.45-1 1-1Z" />
  ),
  instagram: (
    <path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm4 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM17.25 6.75a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
  ),
  tiktok: (
    <path d="M14.5 3h2.2c.2 1.5 1.3 2.7 2.8 3v2.2c-1-.02-2-.33-2.8-.88v6.4a4.8 4.8 0 1 1-4.8-4.8c.2 0 .4.01.6.04v2.25a2.6 2.6 0 1 0 1.8 2.47V3Z" />
  ),
  youtube: (
    <path d="M21.6 7.6a2.5 2.5 0 0 0-1.76-1.77C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.84.43A2.5 2.5 0 0 0 2.4 7.6 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.4 2.5 2.5 0 0 0 1.76 1.77C5.8 18.6 12 18.6 12 18.6s6.2 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.4ZM10 15V9l5.2 3-5.2 3Z" />
  ),
};

export default function SocialIcon({ platform, className }: { platform: SocialPlatform; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      {ICON_PATHS[platform]}
    </svg>
  );
}
