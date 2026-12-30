import { ArrowDownRight, ExternalLink, FolderGit2, Globe, Instagram, Phone } from 'lucide-react';
import { COPY, IMAGES, Lang, OFFICE_INFO } from '../data/properties';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Lang;
  onToggleLang: () => void;
  onOpenGithubSync: () => void;
  savedInquiryCount: number;
  onOpenSavedInquiries: () => void;
}

export function HeroSection({
  lang,
  onToggleLang,
  onOpenGithubSync,
  savedInquiryCount,
  onOpenSavedInquiries,
}: HeroSectionProps) {
  const t = COPY[lang];

  return (
    <section id="top" className="bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-12 lg:pt-8 lg:pb-16">
        {/* Quiet utility bar below header for regional marker, direct contact & language switch */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#F1F5F9] text-sm text-[#475569]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-medium text-[#334155]">{t.heroKicker}</span>
            <span className="hidden sm:inline text-[#CBD5E1]" aria-hidden="true">
              ·
            </span>
            <a
              href={OFFICE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-[#14532D] hover:underline underline-offset-4 tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
              <span>
                {lang === 'hi' ? OFFICE_INFO.contactNameHi : OFFICE_INFO.contactNameEn}:{' '}
                {OFFICE_INFO.phone}
              </span>
            </a>
            <span className="hidden sm:inline text-[#CBD5E1]" aria-hidden="true">
              ·
            </span>
            <a
              href={OFFICE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#0F172A] hover:text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap"
            >
              <Instagram className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
              <span>
                {lang === 'hi' ? 'Instagram — अधिक विवरण देखें' : 'Instagram — More Details'}
              </span>
              <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
            </a>
          </div>
          <div className="flex items-center gap-5">
            {savedInquiryCount > 0 && (
              <button
                type="button"
                onClick={onOpenSavedInquiries}
                className="text-[#14532D] hover:underline underline-offset-4 font-medium cursor-pointer whitespace-nowrap tabular-nums"
              >
                {lang === 'hi'
                  ? `आपकी पूछताछ (${savedInquiryCount})`
                  : `Saved Inquiries (${savedInquiryCount})`}
              </button>
            )}
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 text-[#0F172A] hover:text-[#14532D] font-medium cursor-pointer whitespace-nowrap"
            >
              <Globe className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span>{t.langToggle}</span>
            </button>
          </div>
        </div>

        {/* Balanced 2-column editorial hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-1">
            <div>
              <h1
                className="font-display font-semibold text-[#0F172A] tracking-tight leading-[1.18] max-w-xl"
                style={{
                  fontSize: 'clamp(2.1rem, 3.6vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                {t.heroTitle}
              </h1>
              <p className="mt-5 text-base sm:text-[17px] leading-[1.7] text-[#475569] max-w-lg">
                {t.heroSubtitle}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#new-homes"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap"
              >
                <span>{t.heroPrimaryCta}</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenGithubSync}
                className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#0F172A] hover:text-[#14532D] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#14532D] transition-colors cursor-pointer whitespace-nowrap"
              >
                <FolderGit2 className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                <span>{t.heroSecondaryCta}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[260px] sm:min-h-[380px] lg:min-h-[430px] overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F1F5F9]">
              <SafeImage
                src={IMAGES.hero}
                alt={
                  lang === 'hi'
                    ? 'विजल्पुर नवसारी में आधुनिक इंडिपेंडेंट बंगलो'
                    : 'Modern independent bungalow in Vijalpore, Navsari'
                }
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 sm:p-6">
                <p className="text-sm font-medium text-white">
                  {lang === 'hi'
                    ? 'ओम हरि प्रॉपर्टीज और कंसल्टेंसी · मंगलम रेज़िडेंसी, विजल्पुर'
                    : 'Om Hari Properties & Consultancy · Mangalam Residency, Vijalpore'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip directly below hero split */}
        <div className="mt-10 pt-8 border-t border-[#E2E8F0] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <a href="#new-homes" className="group block">
            <p className="font-display text-lg sm:text-xl font-semibold text-[#0F172A] tabular-nums group-hover:text-[#14532D] transition-colors">
              {t.statHomes}
            </p>
            <p className="mt-1 text-sm text-[#64748B]">{t.statHomesLabel}</p>
          </a>

          <a href="#rental-flats" className="group block">
            <p className="font-display text-lg sm:text-xl font-semibold text-[#0F172A] tabular-nums group-hover:text-[#14532D] transition-colors">
              {t.statFlats}
            </p>
            <p className="mt-1 text-sm text-[#64748B]">{t.statFlatsLabel}</p>
          </a>

          <a href="#land" className="group block">
            <p className="font-display text-lg sm:text-xl font-semibold text-[#0F172A] tabular-nums group-hover:text-[#14532D] transition-colors">
              {t.statLand}
            </p>
            <p className="mt-1 text-sm text-[#64748B]">{t.statLandLabel}</p>
          </a>

          <button
            type="button"
            onClick={onOpenGithubSync}
            className="group block text-left cursor-pointer"
          >
            <p className="font-display text-lg sm:text-xl font-semibold text-[#0F172A] group-hover:text-[#14532D] transition-colors">
              {t.statGithub}
            </p>
            <p className="mt-1 text-sm text-[#64748B]">{t.statGithubLabel}</p>
          </button>
        </div>
      </div>
    </section>
  );
}
