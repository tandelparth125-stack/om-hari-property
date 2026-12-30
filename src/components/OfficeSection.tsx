import { useState } from 'react';
import { Check, Clock, Copy, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COPY, IMAGES, InquiryRecord, Lang, OFFICE_INFO } from '../data/properties';
import { SafeImage } from './SafeImage';

interface OfficeSectionProps {
  lang: Lang;
  onAddInquiry: (entry: Omit<InquiryRecord, 'id' | 'createdAt'>) => void;
}

export function OfficeSection({ lang, onAddInquiry }: OfficeSectionProps) {
  const t = COPY[lang];
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [topic, setTopic] = useState<'home' | 'flat' | 'land' | 'loan'>('home');
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        lang === 'hi' ? OFFICE_INFO.addressHi : OFFICE_INFO.addressEn
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError(lang === 'hi' ? 'कृपया अपना नाम दर्ज करें।' : 'Please enter your name.');
      return;
    }
    if (digits.length < 10) {
      setError(
        lang === 'hi'
          ? 'कृपया कम से कम 10 अंकों का मान्य मोबाइल नंबर दर्ज करें।'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }
    setError(null);

    const topicText =
      topic === 'home'
        ? lang === 'hi'
          ? 'ऑफिस विजिट — न्यू होम'
          : 'Office Visit — New Home'
        : topic === 'flat'
          ? lang === 'hi'
            ? 'ऑफिस विजिट — किराए का फ्लैट'
            : 'Office Visit — Rental Flat'
          : topic === 'land'
            ? lang === 'hi'
              ? 'ऑफिस विजिट — लैंड (1–300 बीघा)'
              : 'Office Visit — Land (1–300 Bigha)'
            : lang === 'hi'
              ? 'ऑफिस विजिट — फास्ट होम / पर्सनल लोन'
              : 'Office Visit — Fast Home / Personal Loan';

    onAddInquiry({
      intent: 'office',
      propertyTitle: topicText,
      name: name.trim(),
      phone: digits.slice(-10),
      preferredDate: preferredDate || (lang === 'hi' ? 'जल्द से जल्द' : 'Earliest convenient'),
      budgetOrSize: '',
      message: lang === 'hi' ? 'मंगलम रेज़िडेंसी ऑफिस में भेंट।' : 'In-person visit at Mangalam Residency office.',
    });

    setSubmittedRef(`OH-${Date.now().toString().slice(-4)}`);
    setName('');
    setPhone('');
    setPreferredDate('');
  };

  return (
    <section id="office" className="py-16 lg:py-24 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#14532D] mb-2">
            {lang === 'hi' ? '05. प्रत्यक्ष परामर्श' : '05. In-Person Consultation'}
          </p>
          <h2
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F172A] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {t.officeTitle}
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">{t.officeSubtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left column: Office photo & exact verbatim address */}
          <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-lg overflow-hidden flex flex-col">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#F1F5F9]">
              <SafeImage
                src={IMAGES.officeBuilding}
                alt={
                  lang === 'hi'
                    ? 'ओम हरि कंसल्टेंसी ऑफिस, मंगलम रेज़िडेंसी, विजल्पुर नवसारी'
                    : 'Om Hari Consultancy Office at Mangalam Residency, Vijalpore Navsari'
                }
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#0F172A]">
                  {lang === 'hi' ? OFFICE_INFO.brandHi : OFFICE_INFO.brandEn}
                </h3>

                <div className="mt-4 flex items-start gap-3 text-base text-[#0F172A] leading-relaxed">
                  <MapPin
                    className="w-5 h-5 text-[#14532D] shrink-0 mt-1 stroke-[1.75]"
                    aria-hidden="true"
                  />
                  <p className="font-medium">
                    {lang === 'hi' ? OFFICE_INFO.addressHi : OFFICE_INFO.addressEn}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-3 text-base text-[#0F172A]">
                  <Phone
                    className="w-4 h-4 text-[#14532D] shrink-0 stroke-[2]"
                    aria-hidden="true"
                  />
                  <span className="text-[#475569]">
                    {lang === 'hi' ? 'संपर्क:' : 'Contact:'}
                  </span>
                  <span className="font-semibold">
                    {lang === 'hi' ? OFFICE_INFO.contactNameHi : OFFICE_INFO.contactNameEn}
                  </span>
                  <span className="text-[#CBD5E1]" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={OFFICE_INFO.phoneHref}
                    className="font-semibold text-[#14532D] hover:underline underline-offset-4 tabular-nums"
                  >
                    {OFFICE_INFO.phone}
                  </a>
                </div>

                <div className="mt-3 flex items-center gap-3 text-sm text-[#475569]">
                  <Clock className="w-4 h-4 text-[#64748B] shrink-0" aria-hidden="true" />
                  <span>{lang === 'hi' ? OFFICE_INFO.hoursHi : OFFICE_INFO.hoursEn}</span>
                </div>

                <p className="mt-4 pt-4 border-t border-[#F1F5F9] text-sm text-[#64748B]">
                  {lang === 'hi' ? OFFICE_INFO.serviceAreaHi : OFFICE_INFO.serviceAreaEn}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={OFFICE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {lang === 'hi'
                      ? `कॉल करें (${OFFICE_INFO.phone})`
                      : `Call ${OFFICE_INFO.phone}`}
                  </span>
                </a>

                <a
                  href={OFFICE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#14532D] hover:text-[#14532D] rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={OFFICE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#14532D] hover:text-[#14532D] rounded-md transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'Instagram देखें' : 'Instagram'}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#0F172A] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#14532D]" aria-hidden="true" />
                      <span className="text-[#14532D]">{t.addressCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{t.copyAddress}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right column: Office Visit Scheduling Form */}
          <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#0F172A]">
                {lang === 'hi'
                  ? 'ऑफिस विजिट का समय तय करें'
                  : 'Schedule an Office Visit'}
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                {lang === 'hi'
                  ? 'मंगलम रेज़िडेंसी (गोल्ड्डी सोलर फैक्ट्री के पास) आने से पहले अपना समय दर्ज करें ताकि हम आपकी पसंद की प्रॉपर्टी सूची तैयार रख सकें।'
                  : 'Share your preferred time so we can prepare relevant listings and verified documents ahead of your visit.'}
              </p>

              {submittedRef ? (
                <div className="mt-8 bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg p-6">
                  <p className="font-display text-lg font-semibold text-[#14532D]">
                    {lang === 'hi'
                      ? 'आपका ऑफिस विजिट अनुरोध दर्ज हो गया है।'
                      : 'Your office visit request has been saved.'}
                  </p>
                  <p className="mt-2 text-sm text-[#166534] tabular-nums">
                    {lang === 'hi' ? `संदर्भ संख्या: ${submittedRef}` : `Reference: ${submittedRef}`}
                  </p>
                  <p className="mt-2 text-sm text-[#334155]">
                    {lang === 'hi' ? OFFICE_INFO.addressHi : OFFICE_INFO.addressEn}
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#14532D] tabular-nums">
                    {lang === 'hi'
                      ? `सीधे संपर्क (${OFFICE_INFO.contactNameHi}): `
                      : `Direct Contact (${OFFICE_INFO.contactNameEn}): `}
                    <a href={OFFICE_INFO.phoneHref} className="underline underline-offset-4">
                      {OFFICE_INFO.phone}
                    </a>
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="mt-5 px-4 py-2 text-sm font-medium text-[#14532D] bg-white border border-[#86EFAC] rounded-md cursor-pointer"
                  >
                    {lang === 'hi' ? 'नया अनुरोध भेजें' : 'Submit Another Request'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#334155] mb-1.5">
                      {lang === 'hi' ? 'आपका नाम' : 'Full Name'}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === 'hi' ? 'जैसे: रमेश पटेल' : 'e.g. Ramesh Patel'}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A] focus:border-[#14532D]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#334155] mb-1.5">
                        {lang === 'hi' ? 'मोबाइल नंबर' : 'Mobile Number'}
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="98XXXXXXXX"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A] tabular-nums focus:border-[#14532D]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#334155] mb-1.5">
                        {lang === 'hi' ? 'पसंदीदा तारीख' : 'Preferred Date'}
                      </label>
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A] focus:border-[#14532D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#334155] mb-1.5">
                      {lang === 'hi' ? 'परामर्श का विषय' : 'Purpose of Visit'}
                    </label>
                    <select
                      value={topic}
                      onChange={(e) =>
                        setTopic(e.target.value as 'home' | 'flat' | 'land' | 'loan')
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A] focus:border-[#14532D]"
                    >
                      <option value="home">
                        {lang === 'hi'
                          ? 'न्यू होम खरीदना (1–4 BHK, ₹10 लाख – ₹2 करोड़)'
                          : 'Buy New Home (1–4 BHK, ₹10L – ₹2 Cr)'}
                      </option>
                      <option value="flat">
                        {lang === 'hi'
                          ? 'किराए का फ्लैट (₹3,000 – ₹30,000 / माह)'
                          : 'Rent a Flat (₹3,000 – ₹30,000 / mo)'}
                      </option>
                      <option value="land">
                        {lang === 'hi'
                          ? 'लैंड खरीद-बिक्री (1 – 300 बीघा)'
                          : 'Land Buy / Sell (1 – 300 Bigha)'}
                      </option>
                      <option value="loan">
                        {lang === 'hi'
                          ? 'फास्ट होम या पर्सनल लोन सहायता'
                          : 'Fast Home or Personal Loan Support'}
                      </option>
                    </select>
                  </div>

                  {error && (
                    <p className="text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-md px-3.5 py-2">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 px-5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer"
                  >
                    {lang === 'hi' ? 'ऑफिस विजिट बुक करें' : 'Confirm Office Visit'}
                  </button>
                </form>
              )}
            </div>

            <p className="mt-6 pt-4 border-t border-[#F1F5F9] text-xs text-[#64748B]">
              {lang === 'hi'
                ? 'विजल्पुर एवं नवसारी क्षेत्र में निःशुल्क प्रारंभिक साइट मार्गदर्शन।'
                : 'Local site guidance across Vijalpore and Navsari.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
