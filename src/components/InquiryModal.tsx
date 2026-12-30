import { useEffect, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import { InquiryRecord, Lang, OFFICE_INFO } from '../data/properties';

interface InquiryModalProps {
  lang: Lang;
  mode: 'form' | 'history';
  intent: 'visit' | 'apply' | 'land' | 'loan' | 'office';
  propertyTitle: string;
  priceLabel: string;
  savedInquiries: InquiryRecord[];
  onClose: () => void;
  onAddInquiry: (entry: Omit<InquiryRecord, 'id' | 'createdAt'>) => void;
  onDeleteInquiry: (id: string) => void;
}

export function InquiryModal({
  lang,
  mode,
  intent,
  propertyTitle,
  priceLabel,
  savedInquiries,
  onClose,
  onAddInquiry,
  onDeleteInquiry,
}: InquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const heading =
    mode === 'history'
      ? lang === 'hi'
        ? 'आपकी सहेजी गई पूछताछ'
        : 'Saved Inquiries'
      : intent === 'apply'
        ? lang === 'hi'
          ? 'प्रॉपर्टी के लिए अप्लाई करें'
          : 'Apply for Property'
        : intent === 'land'
          ? lang === 'hi'
            ? 'लैंड खरीद-बिक्री संपर्क'
            : 'Land Purchase / Sale Inquiry'
          : intent === 'loan'
            ? lang === 'hi'
              ? 'फास्ट होम / पर्सनल लोन आवेदन'
              : 'Fast Home / Personal Loan Application'
            : lang === 'hi'
              ? 'साइट / ऑफिस विजिट बुक करें'
              : 'Book Site / Office Visit';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError(lang === 'hi' ? 'कृपया अपना पूरा नाम लिखें।' : 'Please enter your full name.');
      return;
    }
    if (digits.length < 10) {
      setError(
        lang === 'hi'
          ? 'कृपया 10 अंकों का मान्य मोबाइल नंबर दर्ज करें।'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }
    setError(null);
    onAddInquiry({
      intent,
      propertyTitle: propertyTitle || (lang === 'hi' ? 'सामान्य परामर्श' : 'General Consultation'),
      name: name.trim(),
      phone: digits.slice(-10),
      preferredDate: preferredDate || (lang === 'hi' ? 'जल्द से जल्द' : 'Earliest convenient'),
      budgetOrSize: priceLabel,
      message: message.trim(),
    });
    setSuccessRef(`OH-${Date.now().toString().slice(-4)}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={heading}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white border border-[#CBD5E1] rounded-lg overflow-hidden shadow-xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E2E8F0] flex items-center justify-between gap-4">
          <h3 className="font-display text-xl font-semibold text-[#0F172A]">{heading}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {mode === 'history' ? (
            savedInquiries.length === 0 ? (
              <p className="text-sm text-[#64748B] text-center py-8">
                {lang === 'hi' ? 'अभी कोई पूछताछ दर्ज नहीं है।' : 'No saved inquiries yet.'}
              </p>
            ) : (
              <div className="divide-y divide-[#E2E8F0]">
                {savedInquiries.map((item) => (
                  <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex justify-between gap-4">
                    <div>
                      <p className="font-semibold text-sm text-[#0F172A]">{item.propertyTitle}</p>
                      <p className="mt-1 text-xs text-[#475569] tabular-nums">
                        {item.name} · {item.phone} · {item.preferredDate}
                      </p>
                      {item.budgetOrSize && (
                        <p className="mt-0.5 text-xs text-[#14532D] font-medium tabular-nums">
                          {item.budgetOrSize}
                        </p>
                      )}
                      {item.message && (
                        <p className="mt-1 text-xs text-[#64748B]">{item.message}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteInquiry(item.id)}
                      aria-label={lang === 'hi' ? 'हटाएँ' : 'Remove'}
                      className="text-[#94A3B8] hover:text-[#991B1B] p-1 self-start cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )
          ) : successRef ? (
            <div className="py-4">
              <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg p-5">
                <p className="font-display text-lg font-semibold text-[#14532D]">
                  {lang === 'hi'
                    ? 'आपका अनुरोध सफलतापूर्वक सहेज लिया गया!'
                    : 'Your request has been saved!'}
                </p>
                <p className="mt-2 text-sm text-[#166534] tabular-nums">
                  {lang === 'hi' ? `संदर्भ संख्या: ${successRef}` : `Reference ID: ${successRef}`}
                </p>
                <p className="mt-3 text-sm text-[#334155] leading-relaxed">
                  {lang === 'hi'
                    ? 'त्वरित जानकारी व दस्तावेज़ देखने के लिए हमारे कार्यालय पधारें:'
                    : 'Visit our office for verified documents and site tours:'}
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#0F172A]">
                  {lang === 'hi' ? OFFICE_INFO.addressHi : OFFICE_INFO.addressEn}
                </p>
                <p className="mt-2 text-sm font-medium text-[#14532D] tabular-nums">
                  {lang === 'hi'
                    ? `सीधे कॉल करें (${OFFICE_INFO.contactNameHi}): `
                    : `Call directly (${OFFICE_INFO.contactNameEn}): `}
                  <a href={OFFICE_INFO.phoneHref} className="underline underline-offset-4">
                    {OFFICE_INFO.phone}
                  </a>
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 w-full py-2.5 px-4 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md cursor-pointer"
              >
                {lang === 'hi' ? 'ठीक है' : 'Done'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {propertyTitle && (
                <div className="pb-4 border-b border-[#F1F5F9]">
                  <p className="text-xs text-[#64748B]">
                    {lang === 'hi' ? 'चयनित प्रॉपर्टी' : 'Selected Property'}
                  </p>
                  <p className="mt-0.5 font-semibold text-base text-[#0F172A]">{propertyTitle}</p>
                  {priceLabel && (
                    <p className="mt-0.5 text-sm font-medium text-[#14532D] tabular-nums">
                      {priceLabel}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-[#334155] mb-1.5">
                  {lang === 'hi' ? 'पूरा नाम' : 'Full Name'}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'hi' ? 'आपका नाम दर्ज करें' : 'Enter your name'}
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
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98XXXXXXXX"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A] tabular-nums focus:border-[#14532D]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#334155] mb-1.5">
                    {lang === 'hi' ? 'विजिट / संपर्क तारीख' : 'Preferred Date'}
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
                  {lang === 'hi' ? 'अतिरिक्त जानकारी (वैकल्पिक)' : 'Notes / Requirements (optional)'}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'hi'
                      ? 'बजट, लोन आवश्यकता या समय के बारे में लिखें'
                      : 'Share budget, loan preference, or visiting time'
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A] focus:border-[#14532D]"
                />
              </div>

              {error && (
                <p className="text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-md px-3.5 py-2">
                  {error}
                </p>
              )}

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 px-5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer"
                >
                  {intent === 'apply' || intent === 'loan'
                    ? lang === 'hi'
                      ? 'आवेदन जमा करें'
                      : 'Submit Application'
                    : lang === 'hi'
                      ? 'विजिट अनुरोध भेजें'
                      : 'Confirm Request'}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="py-3 px-5 text-sm font-medium text-[#475569] border border-[#CBD5E1] rounded-md hover:text-[#0F172A] cursor-pointer"
                >
                  {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
                </button>
              </div>
              <p className="pt-2 text-xs text-[#64748B] text-center tabular-nums">
                {lang === 'hi'
                  ? `तुरंत बात करने के लिए कॉल करें — ${OFFICE_INFO.contactNameHi}: `
                  : `For quick assistance call ${OFFICE_INFO.contactNameEn}: `}
                <a
                  href={OFFICE_INFO.phoneHref}
                  className="font-semibold text-[#14532D] hover:underline underline-offset-2"
                >
                  {OFFICE_INFO.phone}
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
