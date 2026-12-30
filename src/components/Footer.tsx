import { COPY, Lang, OFFICE_INFO } from '../data/properties';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const t = COPY[lang];

  return (
    <footer className="bg-[#0F172A] text-[#CBD5E1] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-6">
            <p className="font-display text-xl font-semibold text-white">
              {lang === 'hi' ? OFFICE_INFO.brandHi : OFFICE_INFO.brandEn}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] max-w-lg">
              {lang === 'hi' ? OFFICE_INFO.addressHi : OFFICE_INFO.addressEn}
            </p>
            <p className="mt-2.5 text-sm text-white tabular-nums">
              {lang === 'hi'
                ? `संपर्क (${OFFICE_INFO.contactNameHi}): `
                : `Contact (${OFFICE_INFO.contactNameEn}): `}
              <a
                href={OFFICE_INFO.phoneHref}
                className="font-semibold text-[#86EFAC] hover:underline underline-offset-4"
              >
                {OFFICE_INFO.phone}
              </a>
            </p>
            <p className="mt-1.5 text-sm text-[#CBD5E1]">
              <a
                href={OFFICE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline underline-offset-4"
              >
                Instagram: {OFFICE_INFO.instagramHandle}
              </a>
            </p>
            <p className="mt-1.5 text-xs text-[#94A3B8]">
              {lang === 'hi' ? OFFICE_INFO.hoursHi : OFFICE_INFO.hoursEn}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-white mb-3">
              {lang === 'hi' ? 'प्रमुख श्रेणियाँ' : 'Categories'}
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  {t.navGallery}
                </a>
              </li>
              <li>
                <a href="#new-homes" className="hover:text-white transition-colors">
                  {t.navHomes}
                </a>
              </li>
              <li>
                <a href="#rental-flats" className="hover:text-white transition-colors">
                  {t.navFlats}
                </a>
              </li>
              <li>
                <a href="#land" className="hover:text-white transition-colors">
                  {t.navLand}
                </a>
              </li>
              <li>
                <a href="#loans" className="hover:text-white transition-colors">
                  {t.navLoan}
                </a>
              </li>
              <li>
                <a href="#office" className="hover:text-white transition-colors">
                  {t.navOffice}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-white mb-3">
              {lang === 'hi' ? 'सेवा क्षेत्र' : 'Service Areas'}
            </p>
            <p className="text-sm leading-relaxed text-[#94A3B8]">
              {lang === 'hi' ? OFFICE_INFO.serviceAreaHi : OFFICE_INFO.serviceAreaEn}
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>
            © {new Date().getFullYear()}{' '}
            {lang === 'hi' ? OFFICE_INFO.brandHi : OFFICE_INFO.brandEn}
          </p>
          <p>{lang === 'hi' ? 'विजल्पुर, नवसारी, गुजरात 396465' : 'Vijalpore, Navsari, Gujarat 396465'}</p>
        </div>
      </div>
    </footer>
  );
}
