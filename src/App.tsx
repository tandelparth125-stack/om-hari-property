/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { GitHubGallerySection } from './components/GitHubGallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InquiryModal } from './components/InquiryModal';
import { LandSection } from './components/LandSection';
import { LoanSection } from './components/LoanSection';
import { MediaLightbox } from './components/MediaLightbox';
import { NewHomesSection } from './components/NewHomesSection';
import { OfficeSection } from './components/OfficeSection';
import { RentalFlatsSection } from './components/RentalFlatsSection';
import {
  DEFAULT_GALLERY_ITEMS,
  GalleryMediaItem,
  InquiryRecord,
  Lang,
} from './data/properties';
import {
  DEFAULT_GITHUB_CONFIG,
  GitHubSyncConfig,
  clearGitHubConfig,
  fetchGitHubGallery,
  loadGitHubConfig,
  saveGitHubConfig,
} from './utils/githubSync';

const INQUIRIES_STORAGE_KEY = 'om_hari_inquiries_v1';
const LANG_STORAGE_KEY = 'om_hari_lang_v1';

interface ModalState {
  open: boolean;
  mode: 'form' | 'history';
  intent: 'visit' | 'apply' | 'land' | 'loan' | 'office';
  propertyTitle: string;
  priceLabel: string;
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return localStorage.getItem(LANG_STORAGE_KEY) === 'en' ? 'en' : 'hi';
    } catch {
      return 'hi';
    }
  });

  const [githubConfig, setGithubConfig] = useState<GitHubSyncConfig>(() => loadGitHubConfig());
  const [galleryItems, setGalleryItems] = useState<GalleryMediaItem[]>(DEFAULT_GALLERY_ITEMS);
  const [connectedLabel, setConnectedLabel] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [showGithubPanel, setShowGithubPanel] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<GalleryMediaItem | null>(null);

  const [savedInquiries, setSavedInquiries] = useState<InquiryRecord[]>(() => {
    try {
      const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as unknown;
      return Array.isArray(parsed) ? (parsed as InquiryRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [modal, setModal] = useState<ModalState>({
    open: false,
    mode: 'form',
    intent: 'visit',
    propertyTitle: '',
    priceLabel: '',
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(savedInquiries));
    } catch {
      // ignore
    }
  }, [savedInquiries]);

  const runSync = useCallback(async (cfg: GitHubSyncConfig) => {
    setIsSyncing(true);
    setSyncError(null);
    try {
      const result = await fetchGitHubGallery(cfg);
      setGalleryItems(result.items);
      setConnectedLabel(result.modeLabel);
      setGithubConfig(cfg);
      saveGitHubConfig(cfg);
      setShowGithubPanel(false);
    } catch (err) {
      setSyncError(
        err instanceof Error
          ? err.message
          : 'GitHub से मीडिया सिंक करने में समस्या आई।'
      );
      setShowGithubPanel(true);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // Auto-sync on mount if user previously connected a GitHub repository or JSON URL
  useEffect(() => {
    const hasSavedRepo =
      (githubConfig.mode === 'repo' && githubConfig.owner.trim() && githubConfig.repo.trim()) ||
      (githubConfig.mode === 'json' && githubConfig.jsonUrl.trim());
    if (hasSavedRepo) {
      void runSync(githubConfig);
    }
    // run once on initial load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleResetGithub = () => {
    clearGitHubConfig();
    setGithubConfig(DEFAULT_GITHUB_CONFIG);
    setConnectedLabel(null);
    setSyncError(null);
    setGalleryItems(DEFAULT_GALLERY_ITEMS);
  };

  const handleOpenInquiry = (
    intent: 'visit' | 'apply' | 'land' | 'loan' | 'office',
    propertyTitle: string,
    priceLabel: string
  ) => {
    setModal({
      open: true,
      mode: 'form',
      intent,
      propertyTitle,
      priceLabel,
    });
  };

  const handleAddInquiry = (entry: Omit<InquiryRecord, 'id' | 'createdAt'>) => {
    const record: InquiryRecord = {
      ...entry,
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setSavedInquiries((prev) => [record, ...prev]);
  };

  const handleDeleteInquiry = (id: string) => {
    setSavedInquiries((prev) => prev.filter((item) => item.id !== id));
  };

  const handleJumpToGithubPanel = () => {
    setShowGithubPanel(true);
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#0F172A]">
      <Header
        lang={lang}
        onBookVisit={() =>
          handleOpenInquiry(
            'visit',
            lang === 'hi' ? 'प्रॉपर्टी / ऑफिस विजिट' : 'Property / Office Visit',
            ''
          )
        }
      />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'hi' ? 'en' : 'hi'))}
          onOpenGithubSync={handleJumpToGithubPanel}
          savedInquiryCount={savedInquiries.length}
          onOpenSavedInquiries={() =>
            setModal({
              open: true,
              mode: 'history',
              intent: 'visit',
              propertyTitle: '',
              priceLabel: '',
            })
          }
        />

        <GitHubGallerySection
          lang={lang}
          items={galleryItems}
          config={githubConfig}
          connectedLabel={connectedLabel}
          isSyncing={isSyncing}
          syncError={syncError}
          showPanel={showGithubPanel}
          onTogglePanel={() => setShowGithubPanel((prev) => !prev)}
          onSaveAndSync={runSync}
          onRefresh={() => runSync(githubConfig)}
          onResetDefault={handleResetGithub}
          onSelectMedia={setSelectedMedia}
        />

        <NewHomesSection
          lang={lang}
          onInquiry={(intent, title, price) => handleOpenInquiry(intent, title, price)}
        />

        <RentalFlatsSection
          lang={lang}
          onInquiry={(intent, title, price) => handleOpenInquiry(intent, title, price)}
        />

        <LandSection
          lang={lang}
          onInquiry={(intent, title, price) => handleOpenInquiry(intent, title, price)}
        />

        <LoanSection
          lang={lang}
          onApplyLoan={(title, summary) => handleOpenInquiry('loan', title, summary)}
        />

        <OfficeSection lang={lang} onAddInquiry={handleAddInquiry} />
      </main>

      <Footer lang={lang} />

      {selectedMedia && (
        <MediaLightbox
          lang={lang}
          item={selectedMedia}
          onClose={() => setSelectedMedia(null)}
          onBookVisit={(title, price) => handleOpenInquiry('visit', title, price)}
        />
      )}

      {modal.open && (
        <InquiryModal
          lang={lang}
          mode={modal.mode}
          intent={modal.intent}
          propertyTitle={modal.propertyTitle}
          priceLabel={modal.priceLabel}
          savedInquiries={savedInquiries}
          onClose={() => setModal((prev) => ({ ...prev, open: false }))}
          onAddInquiry={handleAddInquiry}
          onDeleteInquiry={handleDeleteInquiry}
        />
      )}
    </div>
  );
}
