import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Linkedin, Youtube, Instagram, Facebook } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

const socialLinks = [
  {
    href: 'https://www.linkedin.com/company/botler-le-chatbot-pour-tous/?viewAsMember=true',
    icon: <Linkedin className="w-5 h-5 text-[#030259]" />,
  },
  {
    href: 'https://www.youtube.com/channel/UCXGBmM4ea5JYCFvbUJMk6Fw',
    icon: <Youtube className="w-5 h-5 text-[#030259]" />,
  },
  {
    href: 'https://www.instagram.com/botler360?igsh=MWV4eGxqdjVnMjZkeQ==',
    icon: <Instagram className="w-5 h-5 text-[#030259]" />,
  },
  {
    href: 'https://www.facebook.com/share/1AMvhK8X8L/?mibextid=wwXIfr',
    icon: <Facebook className="w-5 h-5 text-[#030259]" />,
  },
];

const linkCls =
  'text-[#2f4bff] font-semibold text-base leading-relaxed transition-colors hover:text-white focus-visible:text-white outline-none focus-visible:underline';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const sectors = [
    { name: t('home.sectors.tourisme.name'), path: '/tourisme' },
    { name: t('home.sectors.viticulture.name'), path: '/viticulture' },
    { name: t('home.sectors.restaurants.name'), path: '/restaurants' },
    { name: t('home.sectors.boulangerie.name'), path: '/boulangerie' },
    { name: t('home.sectors.immobilier.name'), path: '/immobilier' },
    { name: t('home.sectors.hebergements.name'), path: '/hebergements' },
  ];

  const quickLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.demo'), path: '/demo' },
    { name: t('nav.contact'), path: '/contact' },
    { name: t('footer.legal.terms'), path: '/mentions-legales' },
    { name: t('footer.legal.privacy'), path: '/politique-confidentialite' },
    { name: t('footer.legal.cookies'), path: '/politique-cookies' },
  ];

  const phoneText = t('footer.contact.phone') || '01 86 26 03 90';
  const emailText = t('footer.contact.email') || 'contact@botler360.com';
  const descriptionText =
    t('footer.description') ||
    'Smart chatbots adapted to your industry to revolutionize your customer relationship.';
  const rightsReserved = t('footer.rightsReserved') || 'All rights reserved.';
  const copyrightText = t('footer.copyright') || `\u00A9 ${currentYear} Botler\u2122. ${rightsReserved}`;

  return (
    <footer className="botler-footer relative bg-[#030259] text-white pt-16 pb-4 mt-12 overflow-visible">
      <div className="container-max px-4 sm:px-6">
        <div className="grid gap-10 lg:gap-14 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          {/* Logo + description */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="footer-logo-circle w-12 h-12 rounded-full overflow-hidden border border-white/40 shadow-lg bg-white/95 flex items-center justify-center">
                <img src="/BG.png" alt="Botler logo" className="w-full h-full object-cover" />
              </div>
              <span className="footer-brand text-2xl font-bold tracking-tight">{'Botler\u2122'}</span>
            </div>
            <p className="footer-description text-lg font-semibold leading-relaxed max-w-sm">{descriptionText}</p>
            <div className="flex gap-4 pt-1">
              {socialLinks.map(({ href, icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full bg-white flex items-center justify-center shadow-md hover:opacity-90 transition-opacity"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Sectors */}
          <div>
            <h3 className="footer-heading text-lg font-semibold mb-4">{t('nav.sectors')}</h3>
            <ul className="space-y-2">
              {sectors.map(({ name, path }) => (
                <li key={path}>
                  <Link to={path} className={linkCls}>
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Quick links */}
          <div>
            <h3 className="footer-heading text-lg font-semibold mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              {quickLinks.map(({ name, path }) => (
                <li key={path}>
                  <Link to={path} className={linkCls}>
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="footer-heading text-lg font-semibold mb-4">{t('nav.contact')}</h3>
            <div className="space-y-4 font-semibold text-lg text-white">
              <a
                href={`tel:${phoneText.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 hover:text-[#f7c00a] transition-colors"
              >
                <Phone className="w-5 h-5 text-white" />
                {phoneText}
              </a>
              <a href={`mailto:${emailText}`} className="flex items-center gap-3 hover:text-[#f7c00a] transition-colors">
                <Mail className="w-5 h-5 text-white" />
                {emailText}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/40 mt-12 pt-5 pb-3 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="footer-bottom-text text-sm sm:text-base font-semibold text-center md:text-left text-white">
            {copyrightText}
          </p>
          <p className="footer-bottom-tagline text-sm sm:text-base text-white/75 text-center md:text-left">
            {t('footer.tagline')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
