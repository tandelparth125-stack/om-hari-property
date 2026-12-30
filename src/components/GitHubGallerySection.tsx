import { useState } from 'react';
import {
  Check,
  Copy,
  FolderGit2,
  Play,
  RefreshCw,
  RotateCcw,
  X,
} from 'lucide-react';
import { COPY, GalleryMediaItem, Lang } from '../data/properties';
import {
  GitHubSyncConfig,
  SAMPLE_GALLERY_JSON,
  isYouTubeUrl,
} from '../utils/githubSync';
import { SafeImage } from './SafeImage';

interface GitHubGallerySectionProps {
  lang: Lang;
  items: GalleryMediaItem[];
  config: GitHubSyncConfig;
  connectedLabel: string | null;
  isSyncing: boolean;
  syncError: string | null;
  showPanel: boolean;
  onTogglePanel: () => void;
  onSaveAndSync: (nextConfig: GitHubSyncConfig) => Promise<void>;
  onRefresh: () => Promise<void>;
  onResetDefault: () => void;
  onSelectMedia: (item: GalleryMediaItem) => void;
}

export function GitHubGallerySection({
  lang,
  items,
  config,
  connectedLabel,
  isSyncing,
  syncError,
  showPanel,
  onTogglePanel,
  onSaveAndSync,
  onRefresh,
  onResetDefault,
  onSelectMedia,
}: GitHubGallerySectionProps) {
  const t = COPY[lang];
  const [mediaFilter, setMediaFilter] = useState<'all' | 'image' | 'video'>('all');
  const [draft, setDraft] = useState<GitHubSyncConfig>(config);
  const [copiedTemplate, setCopiedTemplate] = useState(false);

  const visibleItems = items.filter((item) => {
    if (mediaFilter === 'all') return true;
    return item.type === mediaFilter;
  });

  const handleOpenToggle = () => {
    setDraft(config);
    onTogglePanel();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveAndSync(draft);
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(SAMPLE_GALLERY_JSON);
      setCopiedTemplate(true);
      setTimeout(() => setCopiedTemplate(false), 2200);
    } catch {
      setCopiedTemplate(false);
    }
  };

  return (
    <section id="gallery" className="py-16 lg:py-20 bg-[#F8F9FA] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#14532D] mb-2">
              {connectedLabel
                ? lang === 'hi'
                  ? `लाइव स्रोत: ${connectedLabel}`
                  : `Live source: ${connectedLabel}`
                : lang === 'hi'
                  ? 'मुख्य डायनेमिक मीडिया सेक्शन'
                  : 'Featured Dynamic Media Section'}
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F172A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.galleryTitle}
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">{t.gallerySubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {connectedLabel && (
              <button
                type="button"
                onClick={onRefresh}
                disabled={isSyncing}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#0F172A] rounded-md transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
              >
                <RefreshCw
                  className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>{t.refreshMedia}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleOpenToggle}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              {showPanel ? (
                <>
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>{t.closePanel}</span>
                </>
              ) : (
                <>
                  <FolderGit2 className="w-4 h-4" aria-hidden="true" />
                  <span>{t.connectGithub}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Expandable GitHub Sync Configuration Panel */}
        {showPanel && (
          <div className="mt-8 bg-white border border-[#CBD5E1] rounded-lg p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
                  <h3 className="font-display text-xl font-semibold text-[#0F172A]">
                    {lang === 'hi'
                      ? 'GitHub रिपॉजिटरी सेटअप'
                      : 'Connect Public GitHub Repository'}
                  </h3>

                  <div className="inline-flex items-center p-1 bg-[#F1F5F9] rounded-md">
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, mode: 'repo' })}
                      className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                        draft.mode === 'repo'
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {lang === 'hi' ? 'रिपो फ़ोल्डर' : 'Repo Folder'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, mode: 'json' })}
                      className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                        draft.mode === 'json'
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {lang === 'hi' ? 'Raw JSON लिंक' : 'Raw JSON URL'}
                    </button>
                  </div>
                </div>

                {draft.mode === 'repo' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#334155] mb-1.5">
                        {lang === 'hi' ? 'GitHub यूज़रनेम' : 'GitHub Username / Owner'}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. omhariproperties"
                        value={draft.owner}
                        onChange={(e) => setDraft({ ...draft, owner: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#14532D]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#334155] mb-1.5">
                        {lang === 'hi' ? 'रिपॉजिटरी नाम' : 'Repository Name'}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. navsari-listings"
                        value={draft.repo}
                        onChange={(e) => setDraft({ ...draft, repo: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#14532D]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#334155] mb-1.5">
                        {lang === 'hi' ? 'ब्रांच' : 'Branch'}
                      </label>
                      <input
                        type="text"
                        placeholder="main"
                        value={draft.branch}
                        onChange={(e) => setDraft({ ...draft, branch: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#14532D]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#334155] mb-1.5">
                        {lang === 'hi' ? 'फ़ोल्डर पाथ (वैकल्पिक)' : 'Folder Path (optional)'}
                      </label>
                      <input
                        type="text"
                        placeholder="properties"
                        value={draft.path}
                        onChange={(e) => setDraft({ ...draft, path: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#14532D]"
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-medium text-[#334155] mb-1.5">
                      {lang === 'hi'
                        ? 'GitHub Raw gallery.json URL'
                        : 'GitHub Raw gallery.json URL'}
                    </label>
                    <input
                      type="url"
                      required
                      placeholder="https://raw.githubusercontent.com/username/repo/main/gallery.json"
                      value={draft.jsonUrl}
                      onChange={(e) => setDraft({ ...draft, jsonUrl: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#14532D]"
                    />
                  </div>
                )}

                {syncError && (
                  <p className="text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-md px-3.5 py-2.5">
                    {syncError}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={isSyncing}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors disabled:opacity-60 cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw
                      className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    <span>
                      {isSyncing
                        ? lang === 'hi'
                          ? 'सिंक हो रहा है...'
                          : 'Syncing...'
                        : lang === 'hi'
                          ? 'सेव करें और सिंक करें'
                          : 'Save & Sync Now'}
                    </span>
                  </button>

                  {connectedLabel && (
                    <button
                      type="button"
                      onClick={onResetDefault}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1] rounded-md cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'डिफ़ॉल्ट गैलरी दिखाएँ' : 'Reset Default'}</span>
                    </button>
                  )}
                </div>
              </form>

              {/* Concise instructions + copyable gallery.json manifest */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-[#F8F9FA] rounded-md p-5 border border-[#E2E8F0]">
                <div>
                  <h4 className="text-sm font-semibold text-[#0F172A]">
                    {lang === 'hi'
                      ? 'GitHub से सीधे अपडेट करने के 3 आसान चरण'
                      : '3 Simple Steps to Update via GitHub'}
                  </h4>
                  <ol className="mt-3 space-y-2 text-sm text-[#475569] list-decimal list-inside leading-relaxed">
                    <li>
                      {lang === 'hi'
                        ? 'अपना एक पब्लिक GitHub रिपॉजिटरी बनाएँ और उसमें properties फ़ोल्डर रखें।'
                        : 'Create a public GitHub repo with a properties folder.'}
                    </li>
                    <li>
                      {lang === 'hi'
                        ? 'उसमें सीधे .jpg, .png, .webp फ़ोटो या .mp4 वीडियो अपलोड करें।'
                        : 'Upload .jpg, .png, .webp photos or .mp4 videos directly.'}
                    </li>
                    <li>
                      {lang === 'hi'
                        ? 'वैकल्पिक: हिंदी शीर्षक व कीमत दिखाने के लिए gallery.json फ़ाइल जोड़ें।'
                        : 'Optional: Add gallery.json for Hindi titles, prices, and YouTube links.'}
                    </li>
                  </ol>

                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-medium text-[#334155]">gallery.json टेम्पलेट</span>
                      <button
                        type="button"
                        onClick={handleCopyJson}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:underline cursor-pointer"
                      >
                        {copiedTemplate ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'कॉपी हुआ' : 'Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'कॉपी करें' : 'Copy'}</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="font-mono text-[11px] leading-relaxed bg-[#0F172A] text-[#E2E8F0] p-3 rounded-md overflow-x-auto max-h-40">
                      {SAMPLE_GALLERY_JSON}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Interactive media filter controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Gallery media filter"
            className="inline-flex items-center gap-1 p-1 bg-[#E2E8F0]/70 rounded-md"
          >
            {(
              [
                { key: 'all', label: t.allFilter },
                { key: 'image', label: t.photosFilter },
                { key: 'video', label: t.videosFilter },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={mediaFilter === tab.key}
                onClick={() => setMediaFilter(tab.key)}
                className={`px-4 py-1.5 text-sm font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  mediaFilter === tab.key
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="text-sm text-[#64748B] tabular-nums">
            {lang === 'hi'
              ? `${visibleItems.length} मीडिया आइटम`
              : `${visibleItems.length} media items`}
          </p>
        </div>

        {/* Asymmetric editorial media grid */}
        {visibleItems.length === 0 ? (
          <div className="mt-8 bg-white border border-[#E2E8F0] rounded-lg p-12 text-center">
            <p className="text-base font-medium text-[#0F172A]">
              {lang === 'hi'
                ? 'अभी इस श्रेणी में कोई वीडियो नहीं है।'
                : 'No videos are available in the current gallery yet.'}
            </p>
            <p className="mt-2 text-sm text-[#64748B] max-w-md mx-auto">
              {lang === 'hi'
                ? 'GitHub रिपॉजिटरी में .mp4 वीडियो या gallery.json में YouTube लिंक जोड़कर तुरंत यहाँ दिखाएँ।'
                : 'Upload an .mp4 file to your GitHub folder or add a YouTube URL inside gallery.json.'}
            </p>
            <button
              type="button"
              onClick={handleOpenToggle}
              className="mt-5 px-5 py-2.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md cursor-pointer"
            >
              {t.connectGithub}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item, idx) => {
              const title = lang === 'hi' ? item.titleHi : item.titleEn;
              const caption = lang === 'hi' ? item.captionHi : item.captionEn;
              const location = lang === 'hi' ? item.locationHi : item.locationEn;
              const price = lang === 'hi' ? item.priceLabelHi : item.priceLabelEn;
              const isWide = idx === 0 && visibleItems.length >= 4 && mediaFilter === 'all';
              const isYt = item.type === 'video' && isYouTubeUrl(item.url);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectMedia(item)}
                  className={`group text-left bg-white border border-[#E2E8F0] hover:border-[#94A3B8] rounded-lg overflow-hidden transition-colors cursor-pointer flex flex-col ${
                    isWide ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#F1F5F9] ${
                      isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    {item.type === 'video' ? (
                      <>
                        {item.posterUrl ? (
                          <SafeImage
                            src={item.posterUrl}
                            alt={title}
                            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                          />
                        ) : isYt ? (
                          <div className="w-full h-full flex items-center justify-center bg-[#0F172A] text-white p-6 text-center">
                            <span className="text-sm font-medium opacity-90">{title}</span>
                          </div>
                        ) : (
                          <video
                            src={item.url}
                            muted
                            preload="metadata"
                            className="w-full h-full object-cover"
                          />
                        )}
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                          <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white text-[#0F172A] shadow-md">
                            <Play className="w-6 h-6 ml-0.5 fill-current" aria-hidden="true" />
                          </span>
                        </div>
                      </>
                    ) : (
                      <SafeImage
                        src={item.url}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B] mb-2">
                        <span>{location}</span>
                        {price && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#14532D] font-medium tabular-nums">{price}</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>
                          {item.type === 'video'
                            ? lang === 'hi'
                              ? 'वीडियो'
                              : 'Video'
                            : lang === 'hi'
                              ? 'फ़ोटो'
                              : 'Photo'}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-semibold text-[#0F172A] leading-snug group-hover:text-[#14532D] transition-colors">
                        {title}
                      </h3>

                      {caption && (
                        <p className="mt-1.5 text-sm text-[#475569] line-clamp-2 leading-relaxed">
                          {caption}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
