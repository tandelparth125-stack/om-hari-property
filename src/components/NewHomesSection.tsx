import { useState } from 'react';
import {
  COPY,
  Lang,
  NEW_HOMES,
  NewHomeListing,
  formatPriceFromLakhs,
} from '../data/properties';
import { SafeImage } from './SafeImage';

interface NewHomesSectionProps {
  lang: Lang;
  onInquiry: (intent: 'visit' | 'apply', propertyTitle: string, priceLabel: string) => void;
}

type BudgetFilter = 'all' | '10-35' | '35-75' | '75-125' | '125-200';

export function NewHomesSection({ lang, onInquiry }: NewHomesSectionProps) {
  const t = COPY[lang];
  const [bhkFilter, setBhkFilter] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [budgetFilter, setBudgetFilter] = useState<BudgetFilter>('all');

  const filteredHomes = NEW_HOMES.filter((home) => {
    if (bhkFilter !== 'all' && home.bhk !== bhkFilter) return false;
    if (budgetFilter === '10-35' && (home.priceLakhs < 10 || home.priceLakhs > 35)) return false;
    if (budgetFilter === '35-75' && (home.priceLakhs <= 35 || home.priceLakhs > 75)) return false;
    if (budgetFilter === '75-125' && (home.priceLakhs <= 75 || home.priceLakhs > 125)) return false;
    if (budgetFilter === '125-200' && (home.priceLakhs <= 125 || home.priceLakhs > 200))
      return false;
    return true;
  });

  const budgetOptions: { key: BudgetFilter; labelHi: string; labelEn: string }[] = [
    { key: 'all', labelHi: 'सभी बजट', labelEn: 'All Budgets' },
    { key: '10-35', labelHi: '₹10–35 लाख', labelEn: '₹10–35 Lakh' },
    { key: '35-75', labelHi: '₹35–75 लाख', labelEn: '₹35–75 Lakh' },
    { key: '75-125', labelHi: '₹75 लाख–1.25 करोड़', labelEn: '₹75L–1.25 Cr' },
    { key: '125-200', labelHi: '₹1.25–2 करोड़', labelEn: '₹1.25–2 Cr' },
  ];

  const renderCard = (home: NewHomeListing) => {
    const title = lang === 'hi' ? home.titleHi : home.titleEn;
    const location = lang === 'hi' ? home.locationHi : home.locationEn;
    const status = lang === 'hi' ? home.statusHi : home.statusEn;
    const facing = lang === 'hi' ? home.facingHi : home.facingEn;
    const highlights = lang === 'hi' ? home.highlightsHi : home.highlightsEn;
    const priceLabel = formatPriceFromLakhs(home.priceLakhs, lang);

    return (
      <article
        key={home.id}
        className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden flex flex-col justify-between transition-colors hover:border-[#94A3B8]"
      >
        <div>
          {home.image ? (
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#F1F5F9] border-b border-[#E2E8F0]">
              <SafeImage
                src={home.image}
                alt={title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="px-6 pt-6 pb-4 bg-[#F8F9FA] border-b border-[#E2E8F0] flex items-baseline justify-between gap-4">
              <span className="font-display text-3xl font-semibold text-[#0F172A] tabular-nums">
                {home.bhk} BHK
              </span>
              <span className="text-xs font-medium text-[#475569]">
                {home.areaSqFt.toLocaleString('en-IN')} {lang === 'hi' ? 'वर्ग फुट' : 'sq.ft'}
              </span>
            </div>
          )}

          <div className="p-6">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B]">
              <span className="font-semibold text-[#0F172A] tabular-nums">{home.bhk} BHK</span>
              <span aria-hidden="true">·</span>
              <span>{status}</span>
              <span aria-hidden="true">·</span>
              <span>{facing}</span>
            </div>

            <h3 className="mt-2 font-display text-xl font-semibold text-[#0F172A] leading-snug">
              {title}
            </h3>

            <p className="mt-1 text-sm text-[#475569]">{location}</p>

            <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-baseline justify-between gap-3">
              <div>
                <p className="text-2xl font-semibold text-[#14532D] tabular-nums">{priceLabel}</p>
                <p className="mt-0.5 text-xs text-[#64748B] tabular-nums">
                  {home.areaSqFt.toLocaleString('en-IN')} {lang === 'hi' ? 'वर्ग फुट' : 'sq.ft'}
                </p>
              </div>
            </div>

            <p className="mt-3 text-sm text-[#475569] leading-relaxed">{highlights}</p>
          </div>
        </div>

        <div className="px-6 pb-6 pt-2 flex items-center gap-3">
          <button
            type="button"
            onClick={() => onInquiry('visit', `${title} (${home.bhk} BHK)`, priceLabel)}
            className="flex-1 py-2.5 px-4 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.visitBtn}
          </button>
          <button
            type="button"
            onClick={() => onInquiry('apply', `${title} (${home.bhk} BHK)`, priceLabel)}
            className="flex-1 py-2.5 px-4 text-sm font-medium text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#0F172A] rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.applyBtn}
          </button>
        </div>
      </article>
    );
  };

  return (
    <section id="new-homes" className="py-16 lg:py-24 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#14532D] mb-2">
              {lang === 'hi' ? '01. आवासीय बिक्री' : '01. Residential Sales'}
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F172A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.homesTitle}
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">{t.homesSubtitle}</p>
          </div>

          <p className="text-sm text-[#64748B] tabular-nums shrink-0">
            {lang === 'hi'
              ? `${filteredHomes.length} विकल्प उपलब्ध`
              : `${filteredHomes.length} listings shown`}
          </p>
        </div>

        {/* Interactive BHK & Budget Filters */}
        <div className="mt-8 pb-6 border-b border-[#E2E8F0] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1F5F9] rounded-md w-fit">
            {(['all', 1, 2, 3, 4] as const).map((bhk) => (
              <button
                key={bhk}
                type="button"
                onClick={() => setBhkFilter(bhk)}
                className={`px-3.5 py-2 text-sm font-medium rounded transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                  bhkFilter === bhk
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {bhk === 'all' ? t.allFilter : `${bhk} BHK`}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {budgetOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setBudgetFilter(opt.key)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                  budgetFilter === opt.key
                    ? 'border-[#14532D] bg-[#14532D] text-white'
                    : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#0F172A]'
                }`}
              >
                {lang === 'hi' ? opt.labelHi : opt.labelEn}
              </button>
            ))}
          </div>
        </div>

        {filteredHomes.length === 0 ? (
          <div className="mt-10 py-14 px-6 bg-[#F8F9FA] border border-[#E2E8F0] rounded-lg text-center">
            <p className="text-base font-medium text-[#0F172A]">
              {lang === 'hi'
                ? 'इस फ़िल्टर के लिए अभी कोई सूची नहीं दिखी।'
                : 'No homes match this exact BHK and budget combination.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setBhkFilter('all');
                setBudgetFilter('all');
              }}
              className="mt-4 px-5 py-2.5 text-sm font-medium text-white bg-[#0F172A] rounded-md cursor-pointer"
            >
              {lang === 'hi' ? 'सभी न्यू होम दिखाएँ' : 'Show All New Homes'}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHomes.map(renderCard)}
          </div>
        )}
      </div>
    </section>
  );
}
