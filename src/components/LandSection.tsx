import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COPY, IMAGES, LAND_PARCELS, Lang, OFFICE_INFO } from '../data/properties';
import { SafeImage } from './SafeImage';

interface LandSectionProps {
  lang: Lang;
  onInquiry: (intent: 'land', propertyTitle: string, priceLabel: string) => void;
}

type PurposeFilter = 'all' | 'agricultural' | 'residential' | 'highway' | 'industrial';

export function LandSection({ lang, onInquiry }: LandSectionProps) {
  const t = COPY[lang];
  const [purpose, setPurpose] = useState<PurposeFilter>('all');
  const [desiredBigha, setDesiredBigha] = useState<number>(25);

  const purposeLabels: Record<PurposeFilter, { hi: string; en: string }> = {
    all: { hi: 'सभी प्रकार', en: 'All Types' },
    agricultural: { hi: 'कृषि / बागान', en: 'Agricultural' },
    residential: { hi: 'आवासीय प्लॉटिंग', en: 'Residential' },
    highway: { hi: 'हाईवे-टच', en: 'Highway Front' },
    industrial: { hi: 'इंडस्ट्रियल', en: 'Industrial' },
  };

  const filteredParcels = LAND_PARCELS.filter(
    (parcel) => purpose === 'all' || parcel.purpose === purpose
  );

  return (
    <section id="land" className="py-16 lg:py-24 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#14532D] mb-2">
            {lang === 'hi' ? '03. भूमि एवं लैंड बैंक' : '03. Land & Acreage'}
          </p>
          <h2
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F172A] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {t.landTitle}
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">{t.landSubtitle}</p>
        </div>

        {/* Wide panoramic land banner with Bigha requirement selector */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] rounded-lg overflow-hidden border border-[#E2E8F0]">
            <SafeImage
              src={IMAGES.landAerial}
              alt={
                lang === 'hi'
                  ? 'नवसारी दक्षिण गुजरात में 1 से 300 बीघा उपजाऊ एवं हाईवे-टच भूमि'
                  : 'Aerial view of 1 to 300 Bigha agricultural and highway-touch land in Navsari'
              }
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 text-white">
              <p className="font-display text-2xl sm:text-3xl font-semibold tabular-nums">
                {lang === 'hi' ? '1 बीघा से 300 बीघा तक उपलब्ध' : 'Available: 1 to 300 Bigha'}
              </p>
              <p className="mt-1 text-sm text-white/90">
                {lang === 'hi'
                  ? 'नवसारी · विजल्पुर · जलालपोर · बिलीमोरा · चिखली · एनएच-48'
                  : 'Navsari · Vijalpore · Jalalpore · Bilimora · Chikhli · NH-48'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F8F9FA] border border-[#E2E8F0] rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#0F172A]">
                {lang === 'hi'
                  ? 'अपनी ज़रूरत का क्षेत्रफल चुनें'
                  : 'Specify Your Land Requirement'}
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                {lang === 'hi'
                  ? 'सीधे खरीद या बिक्री के लिए कितने बीघा ज़मीन चाहिए, नीचे स्लाइडर से चुनें और संपर्क सूत्र भेजें।'
                  : 'Select your target size in Bigha and send a direct inquiry for verified site documents.'}
              </p>

              <div className="mt-6">
                <div className="flex items-baseline justify-between mb-2">
                  <label htmlFor="bigha-slider" className="text-sm font-medium text-[#334155]">
                    {lang === 'hi' ? 'क्षेत्रफल (बीघा)' : 'Land Size (Bigha)'}
                  </label>
                  <span className="font-display text-3xl font-semibold text-[#14532D] tabular-nums">
                    {desiredBigha} {lang === 'hi' ? 'बीघा' : 'Bigha'}
                  </span>
                </div>
                <input
                  id="bigha-slider"
                  type="range"
                  min={1}
                  max={300}
                  step={1}
                  value={desiredBigha}
                  onChange={(e) => setDesiredBigha(Number(e.target.value))}
                  className="w-full accent-[#14532D] cursor-pointer"
                />
                <div className="flex justify-between text-xs text-[#64748B] mt-1 tabular-nums">
                  <span>{lang === 'hi' ? '1 बीघा' : '1 Bigha'}</span>
                  <span>{lang === 'hi' ? '150 बीघा' : '150 Bigha'}</span>
                  <span>{lang === 'hi' ? '300 बीघा' : '300 Bigha'}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {([1, 5, 25, 100, 300] as const).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setDesiredBigha(preset)}
                    className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer tabular-nums ${
                      desiredBigha === preset
                        ? 'border-[#14532D] bg-[#14532D] text-white'
                        : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#0F172A]'
                    }`}
                  >
                    {preset} {lang === 'hi' ? 'बीघा' : 'Bigha'}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 space-y-2.5">
              <button
                type="button"
                onClick={() =>
                  onInquiry(
                    'land',
                    lang === 'hi'
                      ? `${desiredBigha} बीघा ज़मीन की जानकारी / खरीद-बिक्री`
                      : `${desiredBigha} Bigha Land Requirement`,
                    `${desiredBigha} ${lang === 'hi' ? 'बीघा' : 'Bigha'}`
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer"
              >
                <span>
                  {lang === 'hi'
                    ? `${desiredBigha} बीघा के लिए संपर्क करें`
                    : `Inquire for ${desiredBigha} Bigha`}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <p className="text-center text-xs text-[#475569] tabular-nums">
                {lang === 'hi'
                  ? `संपर्क सूत्र (${OFFICE_INFO.contactNameHi}): `
                  : `Direct Contact (${OFFICE_INFO.contactNameEn}): `}
                <a
                  href={OFFICE_INFO.phoneHref}
                  className="font-semibold text-[#14532D] hover:underline underline-offset-2"
                >
                  {OFFICE_INFO.phone}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Category Filter for Land Ledger */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1F5F9] rounded-md">
            {(Object.keys(purposeLabels) as PurposeFilter[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setPurpose(key)}
                className={`px-3.5 py-1.5 text-sm font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  purpose === key
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {lang === 'hi' ? purposeLabels[key].hi : purposeLabels[key].en}
              </button>
            ))}
          </div>

          <p className="text-sm text-[#64748B] tabular-nums">
            {lang === 'hi'
              ? `${filteredParcels.length} चयनित पार्सल`
              : `${filteredParcels.length} curated parcels`}
          </p>
        </div>

        {/* Structured Land Availability Ledger */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="border-b border-[#CBD5E1] text-xs font-medium text-[#64748B]">
                <th className="py-4 pr-4">{lang === 'hi' ? 'आकार (बीघा)' : 'Size (Bigha)'}</th>
                <th className="py-4 px-4">{lang === 'hi' ? 'विवरण और प्रकार' : 'Parcel Details'}</th>
                <th className="py-4 px-4">{lang === 'hi' ? 'स्थान' : 'Location'}</th>
                <th className="py-4 px-4">{lang === 'hi' ? 'पहुँच / दस्तावेज़' : 'Access & Title'}</th>
                <th className="py-4 pl-4 text-right">{lang === 'hi' ? 'संपर्क' : 'Action'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {filteredParcels.map((parcel) => {
                const title = lang === 'hi' ? parcel.titleHi : parcel.titleEn;
                const location = lang === 'hi' ? parcel.locationHi : parcel.locationEn;
                const road = lang === 'hi' ? parcel.roadAccessHi : parcel.roadAccessEn;
                const legal = lang === 'hi' ? parcel.legalNoteHi : parcel.legalNoteEn;
                const sizeLabel = `${parcel.bigha} ${lang === 'hi' ? 'बीघा' : 'Bigha'}`;
                const isCloseMatch = Math.abs(parcel.bigha - desiredBigha) <= Math.max(5, desiredBigha * 0.35);

                return (
                  <tr
                    key={parcel.id}
                    className={`transition-colors ${
                      isCloseMatch ? 'bg-[#F0FDF4]/60' : 'hover:bg-[#F8F9FA]'
                    }`}
                  >
                    <td className="py-5 pr-4 font-display text-lg font-semibold text-[#0F172A] tabular-nums whitespace-nowrap">
                      {sizeLabel}
                    </td>
                    <td className="py-5 px-4">
                      <p className="font-semibold text-[#0F172A]">{title}</p>
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        {lang === 'hi'
                          ? purposeLabels[parcel.purpose].hi
                          : purposeLabels[parcel.purpose].en}
                      </p>
                    </td>
                    <td className="py-5 px-4 text-[#334155]">{location}</td>
                    <td className="py-5 px-4 text-[#475569]">
                      <span>{road}</span>
                      <span className="mx-1.5 text-[#94A3B8]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#14532D] font-medium">{legal}</span>
                    </td>
                    <td className="py-5 pl-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onInquiry('land', `${title} (${sizeLabel})`, sizeLabel)}
                        className="px-4 py-2 text-sm font-medium text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#14532D] hover:text-[#14532D] rounded-md transition-colors cursor-pointer"
                      >
                        {t.landInquiryBtn}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
