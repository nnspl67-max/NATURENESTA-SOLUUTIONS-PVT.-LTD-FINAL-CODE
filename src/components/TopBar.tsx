import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { Phone, Mail, Instagram, Facebook } from 'lucide-react';

interface TopBarProps {
  isScrolled?: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({ isScrolled = false }) => {
  const { phone, phones, email, emails, social } = COMPANY_INFO;
  const phoneList = phones?.length ? phones : [phone];
  const emailList = emails?.length ? emails : [email];

  const socialLinks = [
    {
      name: 'Instagram',
      href: social?.instagram || 'https://www.instagram.com/naturenesta_soluutions01?knvt=OXplZ3RweHVxcTJw',
      icon: Instagram,
      label: 'Follow us on Instagram',
    },
    {
      name: 'Facebook',
      href: (social?.facebook || '').trim(),
      icon: Facebook,
      label: 'Follow us on Facebook',
    },
  ];

  return (
    <div
      id="top-utility-bar"
      aria-hidden={isScrolled}
      className={`w-full bg-[#E0E5EC] overflow-hidden transition-all duration-300 ease-in-out ${
        isScrolled
          ? 'max-h-0 opacity-0 py-0 border-b-0 pointer-events-none invisible'
          : 'max-h-[180px] opacity-100 py-1.5 border-b border-[#C4CBD6]/60 visible'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-h-[45px] py-0.5">
        <div className="min-h-[45px] flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-4">
          
          {/* LEFT / CENTER AREA: Follow Us + Social Media Icons */}
          <div
            id="topbar-social-area"
            className="flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 w-full sm:w-auto"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-[#55606E] select-none pr-1">
              Follow Us:
            </span>

            <div className="flex items-center gap-1 sm:gap-1.5">
              {socialLinks.map((item) => {
                const IconComponent = item.icon;
                const isClickable = Boolean(item.href);
                const iconColorClass =
                  item.name === 'Facebook'
                    ? 'text-[#55606E] [&_path:first-of-type]:text-[#FF434F]'
                    : '';
                const baseWrapperClass =
                  'min-w-[30px] min-h-[30px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center rounded-xl';
                const iconBadge = (
                  <span
                    className={`w-7 h-7 rounded-xl neu-small-extruded flex items-center justify-center text-[#FF434F] ${
                      isClickable
                        ? 'group-hover:text-[#FF434F] group-hover:neu-inset group-active:neu-inset group-active:scale-95 transition-all duration-200'
                        : ''
                    }`}
                  >
                    <IconComponent
                      className={`w-3.5 h-3.5 ${
                        isClickable ? 'transition-transform duration-200 group-hover:scale-110 ' : ''
                      }${iconColorClass}`}
                    />
                  </span>
                );

                if (!isClickable) {
                  return (
                    <span
                      key={item.name}
                      id={`topbar-social-${item.name.toLowerCase()}`}
                      role="img"
                      aria-label={`${item.name} (coming soon)`}
                      className={`${baseWrapperClass} cursor-default select-none`}
                    >
                      {iconBadge}
                    </span>
                  );
                }

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    id={`topbar-social-${item.name.toLowerCase()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className={`${baseWrapperClass} group focus:outline-none focus:ring-2 focus:ring-[#FF434F]`}
                  >
                    {iconBadge}
                  </a>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDE: Stacked Phone + Stacked Email Contact Details */}
          <div
            id="topbar-contact-area"
            className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 sm:gap-x-8 gap-y-1.5 w-full sm:w-auto"
          >
            {/* Phone Group */}
            <div className="inline-flex items-center gap-2 sm:gap-2.5">
              <Phone
                className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#FF434F] shrink-0"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <div className="flex flex-col leading-[1.25]">
                {phoneList.map((num, idx) => (
                  <div key={num} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <a
                      id={idx === 0 ? 'topbar-phone-link' : `topbar-phone-link-${idx + 1}`}
                      href={`tel:${num.replace(/[^+\d]/g, '') || num}`}
                      className="text-xs font-medium text-[#2C3848] hover:text-[#FF434F] tabular-nums whitespace-nowrap transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF434F] rounded-sm"
                      aria-label={`Call company at ${num}`}
                    >
                      {num}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Email Group */}
            <div className="inline-flex items-center gap-2 sm:gap-2.5">
              <Mail
                className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#FF434F] shrink-0"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <div className="flex flex-col leading-[1.35]">
                {emailList.map((addr, idx) => (
                  <a
                    key={addr}
                    id={idx === 0 ? 'topbar-email-link' : `topbar-email-link-${idx + 1}`}
                    href={`mailto:${addr}`}
                    className="text-xs font-medium text-[#2C3848] hover:text-[#FF434F] whitespace-nowrap transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF434F] rounded-sm"
                    aria-label={`Send email to ${addr}`}
                  >
                    {addr}
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
