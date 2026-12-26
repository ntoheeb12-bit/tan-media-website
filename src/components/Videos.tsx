import type { Video } from "@/content/types";

const embed = (u: string) => {
  const y = u.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/); if (y) return `https://www.youtube-nocookie.com/embed/${y[1]}`;
  const v = u.match(/vimeo\.com\/(\d+)/); return v ? `https://player.vimeo.com/video/${v[1]}` : null;
};
export default function Videos({ videos }: { videos: Video[] }) {
  return (
    <ul className="videos">{videos.map((v) => (
      <li key={v.id}>
        {embed(v.src) ? <iframe src={embed(v.src)!} title={v.title} allow="fullscreen; picture-in-picture" loading="lazy" />
          : <video controls preload="none" playsInline controlsList="nodownload" poster={v.poster} src={v.src} />}
        <p><strong>{v.title}</strong></p>
      </li>
    ))}</ul>
  );
}
