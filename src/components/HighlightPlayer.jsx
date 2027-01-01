import { useEffect, useRef } from 'react';
import './highlight-player.js';

export default function HighlightPlayer({ items, poster, videoSrc, captionsSrc, onSelect }) {
  const ref = useRef(null);
  useEffect(() => { if (ref.current) ref.current.items = items; }, [items, poster, videoSrc, captionsSrc]);
  useEffect(() => {
    const element = ref.current;
    const handleSelect = event => onSelect?.(event.detail);
    element.addEventListener('highlight-select', handleSelect);
    return () => element.removeEventListener('highlight-select', handleSelect);
  }, [onSelect]);
  return <mk-highlight-player ref={ref} poster={poster} video-src={videoSrc} captions-src={captionsSrc} />;
}
