'use client';

import { useEffect, useState } from 'react';
import { Flame } from 'lucide-react';

const WIKI = 'https://en.wikipedia.org';

// Wikimedia thumbnails exist only in fixed widths; 960px is a standard step.
function resize(url: string): string {
  return url.replace(/\/\d+px-/, '/960px-');
}

async function lookup(title: string): Promise<string | null> {
  try {
    const r = await fetch(`${WIKI}/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
    if (r.ok) {
      const d = await r.json();
      if (d.originalimage?.source && d.originalimage.width <= 960) return d.originalimage.source;
      if (d.thumbnail?.source) return resize(d.thumbnail.source);
    }
  } catch {}
  try {
    const q = encodeURIComponent(title);
    const r = await fetch(
      `${WIKI}/w/api.php?action=query&generator=search&gsrsearch=${q}&gsrlimit=1&prop=pageimages&pithumbsize=960&format=json&origin=*`
    );
    if (r.ok) {
      const d = await r.json();
      const page = d.query?.pages ? (Object.values(d.query.pages)[0] as any) : null;
      if (page?.thumbnail?.source) return page.thumbnail.source as string;
    }
  } catch {}
  return null;
}

interface Props {
  imageUrl?: string;
  wikiTitle?: string;
  alt: string;
  className?: string;
}

/**
 * Shows the equipment's own photo. If the item has no fixed imageUrl, the lead
 * photo of its Wikipedia article (Wikimedia Commons, free licence) is loaded.
 */
export function EquipmentImage({ imageUrl, wikiTitle, alt, className }: Props) {
  const [src, setSrc] = useState<string | null>(imageUrl || null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (imageUrl || !wikiTitle) return;
    let alive = true;
    const key = `wimg:${wikiTitle}`;
    try {
      const cached = sessionStorage.getItem(key);
      if (cached) {
        setSrc(cached);
        return;
      }
    } catch {}
    lookup(wikiTitle).then((u) => {
      if (!alive) return;
      if (u) {
        setSrc(u);
        try {
          sessionStorage.setItem(key, u);
        } catch {}
      } else {
        setFailed(true);
      }
    });
    return () => {
      alive = false;
    };
  }, [imageUrl, wikiTitle]);

  if (failed || (!src && !wikiTitle && !imageUrl)) {
    return (
      <div className="w-full h-full flex items-center justify-center text-gray-500">
        <Flame className="w-10 h-10 opacity-30" />
      </div>
    );
  }

  if (!src) return <div className="w-full h-full animate-pulse bg-navy/60" />;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
