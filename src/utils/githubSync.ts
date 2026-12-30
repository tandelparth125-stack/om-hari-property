import { GalleryMediaItem, PropertyCategory } from '../data/properties';

export interface GitHubSyncConfig {
  mode: 'repo' | 'json';
  owner: string;
  repo: string;
  branch: string;
  path: string;
  jsonUrl: string;
}

export const DEFAULT_GITHUB_CONFIG: GitHubSyncConfig = {
  mode: 'repo',
  owner: '',
  repo: '',
  branch: 'main',
  path: 'properties',
  jsonUrl: '',
};

const STORAGE_KEY = 'om_hari_github_config_v1';
const IMAGE_EXT = /\.(jpe?g|png|webp|avif|gif)$/i;
const VIDEO_EXT = /\.(mp4|webm|mov|m4v)$/i;

export function loadGitHubConfig(): GitHubSyncConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_GITHUB_CONFIG;
    const parsed = JSON.parse(raw) as Partial<GitHubSyncConfig>;
    return {
      mode: parsed.mode === 'json' ? 'json' : 'repo',
      owner: typeof parsed.owner === 'string' ? parsed.owner : '',
      repo: typeof parsed.repo === 'string' ? parsed.repo : '',
      branch: typeof parsed.branch === 'string' && parsed.branch.trim() ? parsed.branch : 'main',
      path: typeof parsed.path === 'string' ? parsed.path : '',
      jsonUrl: typeof parsed.jsonUrl === 'string' ? parsed.jsonUrl : '',
    };
  } catch {
    return DEFAULT_GITHUB_CONFIG;
  }
}

export function saveGitHubConfig(config: GitHubSyncConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // ignore storage errors
  }
}

export function clearGitHubConfig(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function isYouTubeUrl(url: string): boolean {
  return /(youtube\.com\/(watch\?v=|embed\/|shorts\/)|youtu\.be\/)/i.test(url);
}

export function toYouTubeEmbedUrl(url: string): string {
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
  const shortsMatch = url.match(/shorts\/([a-zA-Z0-9_-]{6,})/);
  if (shortsMatch) return `https://www.youtube.com/embed/${shortsMatch[1]}`;
  return url;
}

function humanizeFilename(name: string): string {
  return name
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function safeCategory(value: unknown): PropertyCategory {
  if (value === 'home' || value === 'flat' || value === 'land' || value === 'office') {
    return value;
  }
  return 'home';
}

function normalizeJsonEntries(payload: unknown): GalleryMediaItem[] {
  const list = Array.isArray(payload)
    ? payload
    : payload && typeof payload === 'object' && Array.isArray((payload as { items?: unknown[] }).items)
      ? (payload as { items: unknown[] }).items
      : [];

  const today = new Date().toISOString().slice(0, 10);

  return list
    .map((entry, idx): GalleryMediaItem | null => {
      if (!entry || typeof entry !== 'object') return null;
      const item = entry as Record<string, unknown>;
      const url = typeof item.url === 'string' ? item.url.trim() : '';
      if (!url || !/^https?:\/\//i.test(url)) return null;

      const inferredType =
        item.type === 'video' || VIDEO_EXT.test(url) || isYouTubeUrl(url) ? 'video' : 'image';

      const title =
        typeof item.title === 'string' && item.title.trim()
          ? item.title.trim()
          : `प्रॉपर्टी ${idx + 1}`;
      const caption = typeof item.caption === 'string' ? item.caption.trim() : '';
      const location =
        typeof item.location === 'string' && item.location.trim()
          ? item.location.trim()
          : 'विजल्पुर, नवसारी';
      const price = typeof item.price === 'string' ? item.price.trim() : undefined;

      return {
        id: typeof item.id === 'string' ? item.id : `gh-json-${idx}-${url.slice(-8)}`,
        type: inferredType,
        url,
        posterUrl: typeof item.poster === 'string' ? item.poster : undefined,
        titleHi: typeof item.titleHi === 'string' ? item.titleHi : title,
        titleEn: typeof item.titleEn === 'string' ? item.titleEn : title,
        captionHi: typeof item.captionHi === 'string' ? item.captionHi : caption,
        captionEn: typeof item.captionEn === 'string' ? item.captionEn : caption,
        locationHi: typeof item.locationHi === 'string' ? item.locationHi : location,
        locationEn: typeof item.locationEn === 'string' ? item.locationEn : location,
        category: safeCategory(item.category),
        priceLabelHi: typeof item.priceHi === 'string' ? item.priceHi : price,
        priceLabelEn: typeof item.priceEn === 'string' ? item.priceEn : price,
        updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : today,
        source: 'github',
      };
    })
    .filter((item): item is GalleryMediaItem => item !== null);
}

interface GitHubContentItem {
  name: string;
  type: string;
  download_url: string | null;
  path: string;
}

export async function fetchGitHubGallery(
  config: GitHubSyncConfig
): Promise<{ items: GalleryMediaItem[]; modeLabel: string }> {
  if (config.mode === 'json') {
    const cleanUrl = config.jsonUrl.trim();
    if (!cleanUrl || !/^https?:\/\//i.test(cleanUrl)) {
      throw new Error('कृपया मान्य GitHub Raw JSON URL दर्ज करें।');
    }
    const res = await fetch(cleanUrl, { cache: 'no-store' });
    if (!res.ok) {
      throw new Error(`JSON लोड नहीं हो पाया (स्थिति ${res.status})। लिंक और पब्लिक एक्सेस जांचें।`);
    }
    const data = (await res.json()) as unknown;
    const items = normalizeJsonEntries(data);
    if (items.length === 0) {
      throw new Error('इस JSON फ़ाइल में कोई मान्य फ़ोटो या वीडियो लिंक नहीं मिला।');
    }
    return { items, modeLabel: cleanUrl };
  }

  const owner = config.owner.trim();
  const repo = config.repo.trim();
  const branch = (config.branch || 'main').trim();
  const cleanPath = config.path.trim().replace(/^\/+|\/+$/g, '');

  if (!owner || !repo) {
    throw new Error('कृपया GitHub यूज़रनेम और रिपॉजिटरी नाम दोनों दर्ज करें।');
  }

  const apiUrl = cleanPath
    ? `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${cleanPath}?ref=${encodeURIComponent(branch)}`
    : `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents?ref=${encodeURIComponent(branch)}`;

  const res = await fetch(apiUrl, {
    headers: { Accept: 'application/vnd.github+json' },
    cache: 'no-store',
  });

  if (!res.ok) {
    if (res.status === 404) {
      throw new Error('GitHub रिपॉजिटरी या फ़ोल्डर नहीं मिला। नाम, ब्रांच और फ़ोल्डर पाथ जांचें।');
    }
    if (res.status === 403) {
      throw new Error('GitHub API सीमा अस्थायी रूप से पूर्ण हो गई है। कुछ देर बाद पुनः प्रयास करें या Raw JSON URL का उपयोग करें।');
    }
    throw new Error(`GitHub से कनेक्शन विफल रहा (स्थिति ${res.status})।`);
  }

  const payload = (await res.json()) as unknown;
  if (!Array.isArray(payload)) {
    throw new Error('दिया गया पाथ एक फ़ोल्डर नहीं है। कृपया फ़ोल्डर का नाम लिखें।');
  }

  const files = payload as GitHubContentItem[];

  // If gallery.json or media.json exists inside the repo folder, prioritize it for rich captions & YouTube videos
  const manifestFile = files.find(
    (f) => f.type === 'file' && /^(gallery|media)\.json$/i.test(f.name) && f.download_url
  );
  if (manifestFile && manifestFile.download_url) {
    const mRes = await fetch(manifestFile.download_url, { cache: 'no-store' });
    if (mRes.ok) {
      const mData = (await mRes.json()) as unknown;
      const manifestItems = normalizeJsonEntries(mData);
      if (manifestItems.length > 0) {
        return {
          items: manifestItems,
          modeLabel: `${owner}/${repo}/${cleanPath ? cleanPath + '/' : ''}${manifestFile.name}`,
        };
      }
    }
  }

  const today = new Date().toISOString().slice(0, 10);
  const mediaItems: GalleryMediaItem[] = files
    .filter(
      (f) =>
        f.type === 'file' &&
        Boolean(f.download_url) &&
        (IMAGE_EXT.test(f.name) || VIDEO_EXT.test(f.name))
    )
    .map((f, idx) => {
      const isVideo = VIDEO_EXT.test(f.name);
      const niceTitle = humanizeFilename(f.name) || `Property Media ${idx + 1}`;
      const lower = f.name.toLowerCase();
      let category: PropertyCategory = 'home';
      if (lower.includes('flat') || lower.includes('rent')) category = 'flat';
      else if (lower.includes('land') || lower.includes('bigha') || lower.includes('plot'))
        category = 'land';
      else if (lower.includes('office')) category = 'office';

      return {
        id: `gh-file-${idx}-${f.name}`,
        type: isVideo ? 'video' : 'image',
        url: f.download_url as string,
        titleHi: niceTitle,
        titleEn: niceTitle,
        captionHi: `${owner}/${repo} से सीधे सिंक किया गया ${isVideo ? 'वीडियो' : 'फ़ोटो'}।`,
        captionEn: `Synced directly from ${owner}/${repo}.`,
        locationHi: 'विजल्पुर, नवसारी',
        locationEn: 'Vijalpore, Navsari',
        category,
        updatedAt: today,
        source: 'github',
      };
    });

  if (mediaItems.length === 0) {
    throw new Error(
      'इस फ़ोल्डर में कोई फ़ोटो (.jpg/.png/.webp), वीडियो (.mp4/.webm) या gallery.json नहीं मिला।'
    );
  }

  return {
    items: mediaItems,
    modeLabel: `${owner}/${repo}${cleanPath ? '/' + cleanPath : ''} (${branch})`,
  };
}

export const SAMPLE_GALLERY_JSON = `{
  "items": [
    {
      "id": "navsari-villa-01",
      "type": "image",
      "url": "https://raw.githubusercontent.com/USERNAME/REPO/main/properties/villa-front.jpg",
      "titleHi": "3 BHK नया डुप्लेक्स, विजल्पुर",
      "titleEn": "3 BHK New Duplex, Vijalpore",
      "captionHi": "पक्की सड़क, कार पार्किंग और लोन सुविधा उपलब्ध।",
      "locationHi": "विजल्पुर, नवसारी",
      "category": "home",
      "priceHi": "₹58 लाख"
    },
    {
      "id": "navsari-tour-01",
      "type": "video",
      "url": "https://raw.githubusercontent.com/USERNAME/REPO/main/properties/site-tour.mp4",
      "titleHi": "साइट वॉकथ्रू वीडियो",
      "titleEn": "Site Walkthrough Video",
      "captionHi": "गोल्ड्डी सोलर रोड के पास नए प्लॉट व रोड चौड़ाई का पूरा दृश्य।",
      "locationHi": "नवसारी रिंग रोड",
      "category": "land",
      "priceHi": "12 बीघा"
    }
  ]
}`;
