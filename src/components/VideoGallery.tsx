import { useRef, useState } from 'react';
import './gallery-media.css';

const VIDEO_CAPTIONS = [
  'Electrical panel interior', 'Close-up inside a distribution panel', 'Control gear and panel wiring',
  'Switchgear cabinet', 'Electrical panel service footage', 'Industrial switchboard field footage',
  'Field team working beside an electrical cabinet', 'Industrial electrical maintenance in progress',
  'Electrical service demonstration and site team', 'Switchgear cabinet cleaning footage',
  'Electrical panel servicing in the field', 'Inside an industrial electrical enclosure',
  'Electrical control and distribution panel', 'Electrical cabinet maintenance close-up',
  'Site footage from an electrical panel service',
] as const;

export const COMPANY_VIDEOS = VIDEO_CAPTIONS.map((title, index) => {
  const clip = (index % 5) + 1;
  return { id: index + 1, title, src: `/videos/clips/accumax-${String(clip).padStart(2, '0')}.mp4`, poster: `/videos/posters/accumax-video-${clip}-278.webp` };
});

export function VideoGallery() {
  const root = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState<number[]>([]);
  return <div className="video-library-content"><div className="video-library-intro"><span className="eyebrow">ACCUMAX SHORTS</span><h2>From the field</h2><p>Scroll, swipe or use the arrow buttons to move between reels.</p></div><div className="gallery-video-grid" ref={root}>
    {COMPANY_VIDEOS.map(video => failed.includes(video.id) ? (
      <div className="gallery-video-error" key={video.id} role="status">
        <strong>{video.title}</strong>
        <p>This video could not load. You can open it directly below.</p>
        <a className="site-cta" href={video.src} target="_blank" rel="noreferrer"><span className="button-label">Open video</span></a>
      </div>
    ) : (
      <video key={video.id} src={video.src} poster={video.poster} width={668} height={1080} controls playsInline preload="none" aria-label={video.title}
        onPlay={event => { root.current?.querySelectorAll('video').forEach(other => { if (other !== event.currentTarget) other.pause(); }); }}
        onError={() => setFailed(previous => [...previous, video.id])}
      />
    ))}
  </div><div className="video-caption-list"><h2>Video captions</h2><ul>{VIDEO_CAPTIONS.map(caption => <li key={caption}>{caption}</li>)}</ul></div></div>;
}
