import { useState } from 'react';
import { COPY, Lang, RENTAL_FLATS, formatINR } from '../data/properties';
import { SafeImage } from './SafeImage';

interface RentalFlatsSectionProps {
  lang: Lang;
  onInquiry: (intent: 'visit' | 'apply', propertyTitle: string, priceLabel: string) => void;
}

export function RentalFlatsSection({ lang, onInquiry }: RentalFlatsSectionProps) {
  const t = COPY[lang];
  const [bhkFilter, setBhkFilter] = useState<'all' | 1 | 2 | 3>('all');
  const [furnishFilter, setFurnishFilter] = useState<'all' | 'furnished' | 'unfurnished'>('all');
  const [maxRent, setMaxRent] = useState<number>(30000);

  const filteredFlats = RENTAL_FLATS.filter((flat) => {
    if (bhkFilter !== 'all' && flat.bhk !== bhkFilter) return false;
    if (furnishFilter === 'furnished' && !flat.furnished) return false;
    if (furnishFilter === 'unfurnished' && flat.furnished) return false;
    if (flat.monthlyRent > maxRent) return false;
    return true;
  });

  return (
    <section id="rental-flats" className="py-16 lg:py-24 bg-[#F8F9FA] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#14532D] mb-2">
              {lang === 'hi' ? '02. मासिक किराया विकल्प' : '02. Monthly Rentals'}
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F172A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.flatsTitle}
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">{t.flatsSubtitle}</p>
          </div>

          <p className="text-sm text-[#64748B] tabular-nums shrink-0">
            {lang === 'hi'
              ? `${filteredFlats.length} फ्लैट उपलब्ध`
              : `${filteredFlats.length} flats available`}
          </p>
        </div>

        {/* Filter Controls */}
        <div className="mt-8 bg-white border border-[#E2E8F0] rounded-lg p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#64748B] mb-2">
              {lang === 'hi' ? 'BHK विकल्प' : 'Configuration'}
            </p>
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1F5F9] rounded-md">
              {(['all', 1, 2, 3] as const).map((bhk) => (
                <button
                  key={bhk}
                  type="button"
                  onClick={() => setBhkFilter(bhk)}
                  className={`px-3 py-1.5 text-sm font-medium rounded transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    bhkFilter === bhk
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {bhk === 'all' ? t.allFilter : `${bhk} BHK`}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#64748B] mb-2">
              {lang === 'hi' ? 'फर्नीचर स्थिति' : 'Furnishing'}
            </p>
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1F5F9] rounded-md">
              {(
                [
                  { key: 'all', label: t.allFilter },
                  { key: 'furnished', label: t.furnished },
                  { key: 'unfurnished', label: t.unfurnished },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setFurnishFilter(opt.key)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    furnishFilter === opt.key
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="flex items-center justify-between text-xs mb-2">
              <label htmlFor="max-rent-range" className="font-medium text-[#64748B]">
                {lang === 'hi' ? 'अधिकतम मासिक किराया' : 'Maximum Monthly Rent'}
              </label>
              <span className="font-semibold text-[#0F172A] tabular-nums">
                {formatINR(maxRent)}
              </span>
            </div>
            <input
              id="max-rent-range"
              type="range"
              min={3000}
              max={30000}
              step={500}
              value={maxRent}
              onChange={(e) => setMaxRent(Number(e.target.value))}
              className="w-full accent-[#14532D] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#64748B] mt-1 tabular-nums">
              <span>₹3,000</span>
              <span>₹15,000</span>
              <span>₹30,000</span>
            </div>
          </div>
        </div>

        {/* Listings Grid */}
        {filteredFlats.length === 0 ? (
          <div className="mt-8 bg-white border border-[#E2E8F0] rounded-lg p-12 text-center">
            <p className="text-base font-medium text-[#0F172A]">
              {lang === 'hi'
                ? 'इस किराए सीमा में कोई फ्लैट उपलब्ध नहीं मिला।'
                : 'No flats match this rent and furnishing filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setBhkFilter('all');
                setFurnishFilter('all');
                setMaxRent(30000);
              }}
              className="mt-4 px-5 py-2.5 text-sm font-medium text-white bg-[#0F172A] rounded-md cursor-pointer"
            >
              {lang === 'hi' ? 'फ़िल्टर रीसेट करें' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFlats.map((flat) => {
              const title = lang === 'hi' ? flat.titleHi : flat.titleEn;
              const location = lang === 'hi' ? flat.locationHi : flat.locationEn;
              const floor = lang === 'hi' ? flat.floorHi : flat.floorEn;
              const available = lang === 'hi' ? flat.availableFromHi : flat.availableFromEn;
              const furnishLabel = flat.furnished ? t.furnished : t.unfurnished;
              const rentLabel = `${formatINR(flat.monthlyRent)} / ${lang === 'hi' ? 'माह' : 'mo'}`;

              return (
                <article
                  key={flat.id}
                  className="bg-white border border-[#E2E8F0] hover:border-[#94A3B8] rounded-lg overflow-hidden flex flex-col justify-between transition-colors"
                >
                  <div>
                    {flat.image ? (
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#F1F5F9] border-b border-[#E2E8F0]">
                        <SafeImage
                          src={flat.image}
                          alt={title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="px-6 pt-6 pb-4 bg-[#F8F9FA] border-b border-[#E2E8F0] flex items-baseline justify-between gap-4">
                        <span className="font-display text-2xl font-semibold text-[#0F172A] tabular-nums">
                          {flat.bhk} BHK
                        </span>
                        <span className="text-xs font-medium text-[#14532D]">{furnishLabel}</span>
                      </div>
                    )}

                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B]">
                        <span className="font-medium text-[#0F172A]">{furnishLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{floor}</span>
                        <span aria-hidden="true">·</span>
                        <span>{available}</span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-semibold text-[#0F172A] leading-snug">
                        {title}
                      </h3>
                      <p className="mt-1 text-sm text-[#475569]">{location}</p>

                      <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-baseline justify-between gap-4">
                        <div>
                          <p className="text-2xl font-semibold text-[#14532D] tabular-nums">
                            {formatINR(flat.monthlyRent)}
                            <span className="text-sm font-normal text-[#64748B]">
                              {lang === 'hi' ? ' / माह' : ' / mo'}
                            </span>
                          </p>
                          <p className="mt-0.5 text-xs text-[#64748B] tabular-nums">
                            {lang === 'hi' ? 'डिपॉज़िट: ' : 'Deposit: '}
                            {formatINR(flat.deposit)} · {flat.areaSqFt}{' '}
                            {lang === 'hi' ? 'वर्ग फुट' : 'sq.ft'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onInquiry('visit', title, rentLabel)}
                      className="flex-1 py-2.5 px-4 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t.visitBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => onInquiry('apply', title, rentLabel)}
                      className="flex-1 py-2.5 px-4 text-sm font-medium text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#0F172A] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t.applyBtn}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
