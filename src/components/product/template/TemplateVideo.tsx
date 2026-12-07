// src/components/product/template/TemplateVideo.tsx
interface TemplateVideoProps {
  url: string;
  title: string;
}

// Admin can paste a YouTube/Vimeo link or an uploaded mp4 — one component handles all three
function toEmbed(url: string): string | null {
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{6,})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0`;
  const vm = url.match(/vimeo\.com\/(\d+)/);
  return vm ? `https://player.vimeo.com/video/${vm[1]}` : null;
}

export default function TemplateVideo({ url, title }: TemplateVideoProps) {
  const embed = toEmbed(url);
  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl bg-ink-dark">
      {embed ? (
        <iframe src={embed} title={title} loading="lazy" allowFullScreen className="h-full w-full" />
      ) : (
        <video src={url} controls preload="metadata" className="h-full w-full object-cover" />
      )}
    </div>
  );
}
