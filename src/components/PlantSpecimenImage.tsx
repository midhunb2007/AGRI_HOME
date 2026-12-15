import { useEffect, useRef, useState } from 'react';
import { MEDIA_ASSETS } from '../data/media';
import { PlantEntry } from '../types/botany';
import { BotanicalIllustration } from './BotanicalIllustration';

// Global cache and request deduplication for Wikimedia botanical specimen photos
const imageUrlCache = new Map<string, string | null>();
const inflightRequests = new Map<string, Promise<string | null>>();

const MAX_CONCURRENT = 6;
let activeCount = 0;
const waitQueue: Array<() => void> = [];

async function withConcurrency<T>(fn: () => Promise<T>): Promise<T> {
  if (activeCount >= MAX_CONCURRENT) {
    await new Promise<void>((resolve) => waitQueue.push(resolve));
  }
  activeCount += 1;
  try {
    return await fn();
  } finally {
    activeCount -= 1;
    const next = waitQueue.shift();
    if (next) next();
  }
}

function cleanSpeciesTitle(scientificName: string): string {
  return scientificName
    .replace(/\b(var\.|subsp\.|f\.|cv\.)\s+\S+/gi, '')
    .replace(/×/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchWikiThumbnail(title: string): Promise<string | null> {
  if (!title) return null;
  try {
    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`,
      { headers: { Accept: 'application/json' } }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      thumbnail?: { source?: string };
      originalimage?: { source?: string };
    };
    return data.thumbnail?.source || data.originalimage?.source || null;
  } catch {
    return null;
  }
}

async function resolvePlantPhoto(plant: PlantEntry): Promise<string | null> {
  if (plant.id === 'pumpkin') return MEDIA_ASSETS.pumpkin;
  if (plant.image) return plant.image;

  const cached = imageUrlCache.get(plant.id);
  if (cached !== undefined) return cached;

  const inflight = inflightRequests.get(plant.id);
  if (inflight) return inflight;

  const task = withConcurrency(async () => {
    const sciTitle = cleanSpeciesTitle(plant.scientificName);
    let url = await fetchWikiThumbnail(sciTitle);

    if (!url) {
      // Fallback to simplified common name lookup
      const common = plant.name.replace(/\([^)]*\)/g, '').trim();
      url = await fetchWikiThumbnail(common);
    }

    imageUrlCache.set(plant.id, url);
    inflightRequests.delete(plant.id);
    return url;
  });

  inflightRequests.set(plant.id, task);
  return task;
}

interface PlantSpecimenImageProps {
  plant: PlantEntry;
  eager?: boolean;
  className?: string;
}

export function PlantSpecimenImage({
  plant,
  eager = false,
  className = '',
}: PlantSpecimenImageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState<boolean>(eager || plant.id === 'pumpkin' || Boolean(plant.image));
  const [loadedSrc, setLoadedSrc] = useState<string | null>(() => {
    if (plant.id === 'pumpkin') return MEDIA_ASSETS.pumpkin;
    if (plant.image) return plant.image;
    return imageUrlCache.get(plant.id) ?? null;
  });

  // Reset state when plant changes
  useEffect(() => {
    if (plant.id === 'pumpkin') {
      setLoadedSrc(MEDIA_ASSETS.pumpkin);
      setInView(true);
      return;
    }
    if (plant.image) {
      setLoadedSrc(plant.image);
      setInView(true);
      return;
    }
    const cached = imageUrlCache.get(plant.id) ?? null;
    setLoadedSrc(cached);
    setInView(eager);
  }, [plant.id, plant.image, eager]);

  // Lazy trigger on scroll for grid cards
  useEffect(() => {
    if (inView || !containerRef.current) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [inView, plant.id]);

  // Resolve and preload authentic Wikimedia specimen photo
  useEffect(() => {
    if (!inView || loadedSrc) return;
    let cancelled = false;

    resolvePlantPhoto(plant).then((url) => {
      if (cancelled || !url) return;
      const preloader = new Image();
      preloader.referrerPolicy = 'no-referrer';
      preloader.onload = () => {
        if (!cancelled) setLoadedSrc(url);
      };
      preloader.src = url;
    });

    return () => {
      cancelled = true;
    };
  }, [inView, plant, loadedSrc]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#F9F7F2] ${className}`}
    >
      {/* Always-available bespoke vector botanical plate underneath */}
      <div className="w-full h-full flex items-center justify-center p-4">
        <BotanicalIllustration
          plantId={plant.id}
          category={plant.category}
          family={plant.family}
          accent={plant.botanicalAccent}
          className="w-36 h-32 sm:w-40 sm:h-36"
        />
      </div>

      {/* Real botanical specimen photo overlaid smoothly when loaded */}
      {loadedSrc && (
        <img
          src={loadedSrc}
          alt={`${plant.name} (${plant.scientificName}) botanical specimen`}
          referrerPolicy="no-referrer"
          loading={eager ? 'eager' : 'lazy'}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
        />
      )}
    </div>
  );
}
