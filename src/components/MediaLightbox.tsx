import { useEffect } from 'react';
import { X } from 'lucide-react';
import { COPY, GalleryMediaItem, Lang } from '../data/properties';
import { isYouTubeUrl, toYouTubeEmbedUrl } from '../utils/githubSync';
import { SafeImage } from './SafeImage';

interface MediaLightboxProps {
  lang: Lang;
  item: GalleryMediaItem;
  onClose: () => void;
  onBookVisit: (title: string, priceLabel: string) => void;
}

export function MediaLightbox({ lang, item, onClose, onBookVisit }: MediaLightboxProps) {
  const t = COPY[lang];
  const title = lang === 'hi' ? item.titleHi : item.titleEn;
  const caption = lang === 'hi' ? item.captionHi : item.captionEn;
  const location = lang === 'hi' ? item.locationHi : item.locationEn;
  const price = (lang === 'hi' ? item.priceLabelHi : item.priceLabelEn) || '';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F172A]/85 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-white rounded-lg overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-black aspect-[16/9] w-full flex items-center justify-center">
          {item.type === 'video' ? (
            isYouTubeUrl(item.url) ? (
              <iframe
                src={toYouTubeEmbedUrl(item.url)}
                title={title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                src={item.url}
                poster={item.posterUrl}
                controls
                autoPlay
                className="w-full h-full object-contain bg-black"
              />
            )
          ) : (
            <SafeImage
              src={item.url}
              alt={title}
              className="w-full h-full object-contain bg-[#0F172A]"
            />
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-[#0F172A] hover:bg-white flex items-center justify-center shadow cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#64748B]">
              <span>{location}</span>
              {price && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#14532D] tabular-nums">{price}</span>
                </>
              )}
              {item.source === 'github' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>GitHub</span>
                </>
              )}
            </div>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#0F172A]">{title}</h3>
            {caption && <p className="mt-1 text-sm text-[#475569]">{caption}</p>}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onBookVisit(title, price);
            }}
            className="px-5 py-2.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.visitBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
