import { useMemo, useState } from 'react';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { COPY, Lang, OFFICE_INFO, formatINR, formatPriceFromLakhs } from '../data/properties';

interface LoanSectionProps {
  lang: Lang;
  onApplyLoan: (propertyTitle: string, summaryLabel: string) => void;
}

type LoanType = 'home' | 'personal';

function calculateEMI(principal: number, annualRate: number, years: number) {
  const months = years * 12;
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate <= 0 || months <= 0) {
    const emi = Math.round(principal / Math.max(1, months));
    return { emi, totalPayable: principal, totalInterest: 0 };
  }
  const factor = Math.pow(1 + monthlyRate, months);
  const emi = Math.round((principal * monthlyRate * factor) / (factor - 1));
  const totalPayable = emi * months;
  const totalInterest = Math.max(0, totalPayable - principal);
  return { emi, totalPayable, totalInterest };
}

export function LoanSection({ lang, onApplyLoan }: LoanSectionProps) {
  const t = COPY[lang];
  const [loanType, setLoanType] = useState<LoanType>('home');
  const [homeLakhs, setHomeLakhs] = useState<number>(35); // 5L to 200L
  const [personalAmount, setPersonalAmount] = useState<number>(500000); // 50k to 50L
  const [homeRate, setHomeRate] = useState<number>(8.6);
  const [personalRate, setPersonalRate] = useState<number>(11.5);
  const [homeYears, setHomeYears] = useState<number>(20);
  const [personalYears, setPersonalYears] = useState<number>(5);

  const principal = loanType === 'home' ? homeLakhs * 100000 : personalAmount;
  const rate = loanType === 'home' ? homeRate : personalRate;
  const years = loanType === 'home' ? homeYears : personalYears;

  const { emi, totalPayable, totalInterest } = useMemo(
    () => calculateEMI(principal, rate, years),
    [principal, rate, years]
  );

  const principalPct = totalPayable > 0 ? Math.round((principal / totalPayable) * 100) : 100;
  const amountLabel =
    loanType === 'home' ? formatPriceFromLakhs(homeLakhs, lang) : formatINR(personalAmount);

  const handleApplyClick = () => {
    const title =
      loanType === 'home'
        ? lang === 'hi'
          ? `फास्ट होम लोन — ${amountLabel}`
          : `Fast Home Loan — ${amountLabel}`
        : lang === 'hi'
          ? `फास्ट पर्सनल लोन — ${amountLabel}`
          : `Fast Personal Loan — ${amountLabel}`;

    const summary =
      lang === 'hi'
        ? `${years} वर्ष · ${rate.toFixed(1)}% · अनुमानित EMI ${formatINR(emi)}/माह`
        : `${years} yrs · ${rate.toFixed(1)}% · Est. EMI ${formatINR(emi)}/mo`;

    onApplyLoan(title, summary);
  };

  const features =
    loanType === 'home'
      ? lang === 'hi'
        ? [
            {
              title: 'नए घर, रीसेल और प्लॉट पर लोन',
              desc: '1 से 4 BHK न्यू होम, रो-हाउस, बंगलो और कंस्ट्रक्शन के लिए त्वरित फ़ाइल सहायता।',
            },
            {
              title: '₹5 लाख से ₹2 करोड़ तक कवरेज',
              desc: 'सरकारी व निजी बैंकों के माध्यम से उचित ब्याज दर और 30 वर्ष तक की अवधि।',
            },
            {
              title: 'कम समय में दस्तावेज़ व स्वीकृति',
              desc: 'आय प्रमाण, प्रॉपर्टी पेपर और बैंक कोऑर्डिनेशन में एक ही स्थान पर मार्गदर्शन।',
            },
          ]
        : [
            {
              title: 'New Homes, Resale & Construction',
              desc: 'Streamlined financing support for 1–4 BHK flats, duplexes, bungalows, and plot builds.',
            },
            {
              title: '₹5 Lakh to ₹2 Crore Coverage',
              desc: 'Coordination with leading public and private banks with tenures up to 30 years.',
            },
            {
              title: 'Fast Paperwork & Approval',
              desc: 'Single-desk assistance for eligibility checks, property valuation, and bank follow-up.',
            },
          ]
      : lang === 'hi'
        ? [
            {
              title: 'तुरंत पर्सनल लोन सहायता',
              desc: 'शादी, घर की सजावट, शिक्षा, व्यवसाय विस्तार या किसी भी व्यक्तिगत ज़रूरत के लिए।',
            },
            {
              title: '₹50,000 से ₹50 लाख तक',
              desc: 'नौकरीपेशा व व्यवसायी दोनों के लिए सरल और पारदर्शी विकल्प।',
            },
            {
              title: 'न्यूनतम दस्तावेज़ प्रक्रिया',
              desc: 'केवल पहचान, बैंक स्टेटमेंट और आय विवरण के साथ तेज़ प्रोसेसिंग सहायता।',
            },
          ]
        : [
            {
              title: 'Quick Personal Financing',
              desc: 'Flexible funds for interiors, renovation, education, medical needs, or personal goals.',
            },
            {
              title: '₹50,000 to ₹50 Lakh Range',
              desc: 'Tailored options for both salaried professionals and self-employed applicants.',
            },
            {
              title: 'Minimal Paperwork',
              desc: 'Simple KYC, income summary, and bank statement review for faster turnaround.',
            },
          ];

  return (
    <section id="loans" className="py-16 lg:py-24 bg-[#F8F9FA] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading Row + Loan Type Switch */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#14532D] mb-2">
              {lang === 'hi' ? '04. त्वरित वित्त सहायता' : '04. Fast Financing Support'}
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F172A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.loanTitle}
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">{t.loanSubtitle}</p>
          </div>

          <div
            role="tablist"
            aria-label="Loan type"
            className="inline-flex items-center gap-1 p-1 bg-[#E2E8F0]/70 rounded-md w-fit shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={loanType === 'home'}
              onClick={() => setLoanType('home')}
              className={`px-4 py-2 text-sm font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                loanType === 'home'
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {lang === 'hi' ? 'होम लोन' : 'Home Loan'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={loanType === 'personal'}
              onClick={() => setLoanType('personal')}
              className={`px-4 py-2 text-sm font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                loanType === 'personal'
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {lang === 'hi' ? 'पर्सनल लोन' : 'Personal Loan'}
            </button>
          </div>
        </div>

        {/* Main 2-column layout: Benefits + Interactive EMI Calculator */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left column: Concise service details */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#0F172A]">
                {loanType === 'home'
                  ? lang === 'hi'
                    ? 'फास्ट होम लोन सेवा'
                    : 'Fast Home Loan Assistance'
                  : lang === 'hi'
                    ? 'फास्ट पर्सनल लोन सेवा'
                    : 'Fast Personal Loan Assistance'}
              </h3>

              <div className="mt-6 divide-y divide-[#F1F5F9]">
                {features.map((feat, idx) => (
                  <div key={feat.title} className="py-4 first:pt-0 last:pb-0">
                    <p className="text-sm font-semibold text-[#0F172A]">
                      0{idx + 1}. {feat.title}
                    </p>
                    <p className="mt-1 text-sm text-[#475569] leading-relaxed">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E2E8F0] space-y-3">
              <p className="text-xs text-[#64748B]">
                {lang === 'hi'
                  ? 'आवश्यक दस्तावेज़: आधार/पैन, पिछले 6 माह का बैंक स्टेटमेंट और आय प्रमाण।'
                  : 'Basic docs: Aadhaar/PAN, last 6 months bank statement, and income proof.'}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={OFFICE_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:underline underline-offset-4 tabular-nums whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {lang === 'hi' ? OFFICE_INFO.contactNameHi : OFFICE_INFO.contactNameEn}:{' '}
                    {OFFICE_INFO.phone}
                  </span>
                </a>
                <span className="text-[#CBD5E1]" aria-hidden="true">
                  ·
                </span>
                <a
                  href={OFFICE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F172A] hover:text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Interactive EMI Calculator */}
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
                <div>
                  <p className="text-xs font-medium text-[#64748B]">
                    {lang === 'hi' ? 'अनुमानित मासिक किस्त (EMI)' : 'Estimated Monthly EMI'}
                  </p>
                  <p className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#14532D] tabular-nums">
                    {formatINR(emi)}
                    <span className="text-base font-normal text-[#64748B]">
                      {lang === 'hi' ? ' / माह' : ' / mo'}
                    </span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-6 text-sm tabular-nums">
                  <div>
                    <p className="text-xs text-[#64748B]">
                      {lang === 'hi' ? 'कुल ब्याज' : 'Total Interest'}
                    </p>
                    <p className="font-semibold text-[#0F172A]">{formatINR(totalInterest)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">
                      {lang === 'hi' ? 'कुल देय राशि' : 'Total Payable'}
                    </p>
                    <p className="font-semibold text-[#0F172A]">{formatINR(totalPayable)}</p>
                  </div>
                </div>
              </div>

              {/* Principal vs Interest split bar */}
              <div className="mt-5">
                <div className="h-2.5 w-full rounded-full overflow-hidden bg-[#CBD5E1] flex">
                  <div
                    className="h-full bg-[#14532D] transition-all duration-200"
                    style={{ width: `${principalPct}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-[#64748B] tabular-nums">
                  <span>
                    {lang === 'hi' ? 'मूल राशि' : 'Principal'}: {amountLabel} ({principalPct}%)
                  </span>
                  <span>
                    {lang === 'hi' ? 'ब्याज' : 'Interest'}: {100 - principalPct}%
                  </span>
                </div>
              </div>

              {/* Sliders */}
              <div className="mt-7 space-y-6">
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <label htmlFor="loan-amount-range" className="font-medium text-[#334155]">
                      {lang === 'hi' ? 'लोन राशि' : 'Loan Amount'}
                    </label>
                    <span className="font-semibold text-[#0F172A] tabular-nums">{amountLabel}</span>
                  </div>
                  {loanType === 'home' ? (
                    <>
                      <input
                        id="loan-amount-range"
                        type="range"
                        min={5}
                        max={200}
                        step={5}
                        value={homeLakhs}
                        onChange={(e) => setHomeLakhs(Number(e.target.value))}
                        className="w-full accent-[#14532D] cursor-pointer"
                      />
                      <div className="flex justify-between text-[11px] text-[#64748B] mt-1 tabular-nums">
                        <span>{lang === 'hi' ? '₹5 लाख' : '₹5L'}</span>
                        <span>{lang === 'hi' ? '₹1 करोड़' : '₹1 Cr'}</span>
                        <span>{lang === 'hi' ? '₹2 करोड़' : '₹2 Cr'}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <input
                        id="loan-amount-range"
                        type="range"
                        min={50000}
                        max={5000000}
                        step={50000}
                        value={personalAmount}
                        onChange={(e) => setPersonalAmount(Number(e.target.value))}
                        className="w-full accent-[#14532D] cursor-pointer"
                      />
                      <div className="flex justify-between text-[11px] text-[#64748B] mt-1 tabular-nums">
                        <span>₹50,000</span>
                        <span>{lang === 'hi' ? '₹25 लाख' : '₹25L'}</span>
                        <span>{lang === 'hi' ? '₹50 लाख' : '₹50L'}</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <label htmlFor="loan-rate-range" className="font-medium text-[#334155]">
                        {lang === 'hi' ? 'ब्याज दर (वार्षिक)' : 'Interest Rate (p.a.)'}
                      </label>
                      <span className="font-semibold text-[#0F172A] tabular-nums">
                        {rate.toFixed(1)}%
                      </span>
                    </div>
                    <input
                      id="loan-rate-range"
                      type="range"
                      min={loanType === 'home' ? 7.5 : 9.5}
                      max={loanType === 'home' ? 14 : 18}
                      step={0.1}
                      value={rate}
                      onChange={(e) =>
                        loanType === 'home'
                          ? setHomeRate(Number(e.target.value))
                          : setPersonalRate(Number(e.target.value))
                      }
                      className="w-full accent-[#14532D] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <label htmlFor="loan-tenure-range" className="font-medium text-[#334155]">
                        {lang === 'hi' ? 'अवधि (वर्ष)' : 'Tenure (Years)'}
                      </label>
                      <span className="font-semibold text-[#0F172A] tabular-nums">
                        {years} {lang === 'hi' ? 'वर्ष' : 'yrs'}
                      </span>
                    </div>
                    <input
                      id="loan-tenure-range"
                      type="range"
                      min={loanType === 'home' ? 5 : 1}
                      max={loanType === 'home' ? 30 : 7}
                      step={1}
                      value={years}
                      onChange={(e) =>
                        loanType === 'home'
                          ? setHomeYears(Number(e.target.value))
                          : setPersonalYears(Number(e.target.value))
                      }
                      className="w-full accent-[#14532D] cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#64748B]">
                {lang === 'hi'
                  ? 'यह एक अनुमानित गणना है; अंतिम दर बैंक पात्रता पर निर्भर करती है।'
                  : 'Indicative calculation; final rate depends on bank eligibility.'}
              </p>

              <button
                type="button"
                onClick={handleApplyClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>
                  {loanType === 'home'
                    ? lang === 'hi'
                      ? 'होम लोन के लिए अप्लाई करें'
                      : 'Apply for Home Loan'
                    : lang === 'hi'
                      ? 'पर्सनल लोन के लिए अप्लाई करें'
                      : 'Apply for Personal Loan'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
