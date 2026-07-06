/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext.js';

export default function Footer() {
  const { t, language } = useApp();

  return (
    <footer id="app-footer" className="bg-stone-900 text-stone-300 pt-16 pb-8 mt-24 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand & Opening Hours */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-white tracking-tight">
              {t('appName')}
            </h3>
            <p className="text-stone-400 text-sm leading-relaxed">
              {language === 'ar'
                ? 'مخبز وبيت حلويات رائد بالقاهرة، ندمج التقنيات الفرنسية العريقة مع كرم الضيافة المصري لتقديم مخبوزات لا تُنسى.'
                : 'Cairo’s leading artisanal bakery. We blend heritage French methods with local hospitality to bake magic daily.'}
            </p>
            <div className="flex items-center space-x-2 space-x-reverse text-stone-400 text-xs">
              <Clock className="w-4 h-4 text-gold-400" />
              <span>
                {language === 'ar'
                  ? 'يومياً: من 7:00 صباحاً حتى 11:00 مساءً'
                  : 'Daily: 7:00 AM - 11:00 PM (Cairo Time)'}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-medium text-sm tracking-wider uppercase mb-4">
              {language === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/menu" className="hover:text-gold-400 transition-colors">
                  {t('menu')}
                </Link>
              </li>
              <li>
                <Link to="/reservation" className="hover:text-gold-400 transition-colors">
                  {t('reservation')}
                </Link>
              </li>
              <li>
                <Link to="/custom-orders" className="hover:text-gold-400 transition-colors">
                  {t('customOrders')}
                </Link>
              </li>
              <li>
                <Link to="/delivery" className="hover:text-gold-400 transition-colors">
                  {t('delivery')}
                </Link>
              </li>
              <li>
                <Link to="/design-system" className="hover:text-gold-400 transition-colors">
                  {t('designSystem')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Local Delivery Info */}
          <div className="space-y-3">
            <h4 className="text-white font-medium text-sm tracking-wider uppercase mb-4">
              {t('delivery')}
            </h4>
            <p className="text-stone-400 text-sm leading-relaxed">
              {language === 'ar'
                ? 'نوفر خدمة التوصيل السريع لجميع مناطق القاهرة والجيزة بما فيها مصر الجديدة، المعادي، التجمع الخامس، زايد وأكتوبر.'
                : 'Fast courier service covering all Cairo and Giza districts, including Heliopolis, Maadi, Fifth Settlement, Zayed, and 6th October.'}
            </p>
            <div className="text-xs bg-stone-800 border border-stone-700/50 p-2.5 rounded text-gold-400 font-medium">
              {language === 'ar'
                ? 'الدفع نقداً، فيزا، فودافون كاش، وإنستاباي'
                : 'COD, Visa, Vodafone Cash & InstaPay accepted'}
            </div>
          </div>

          {/* Contact Coordinates */}
          <div className="space-y-3">
            <h4 className="text-white font-medium text-sm tracking-wider uppercase mb-4">
              {language === 'ar' ? 'اتصل بنا بالقاهرة' : 'Cairo Contacts'}
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2.5 space-x-reverse">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>{t('addressVal')}</span>
              </li>
              <li className="flex items-center space-x-2.5 space-x-reverse">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <span dir="ltr">{t('phoneVal')}</span>
              </li>
              <li className="flex items-center space-x-2.5 space-x-reverse">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span>{t('emailVal')}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col md:flex-row items-center justify-between text-xs text-stone-500">
          <p>© {new Date().getFullYear()} {t('appName')}. {language === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}</p>
          <div className="flex items-center space-x-1 space-x-reverse mt-2 md:mt-0 text-stone-400">
            <ShieldCheck className="w-4 h-4 text-gold-500" />
            <span>
              {language === 'ar'
                ? 'بوابة آمنة وموثوقة 100٪ بجمهورية مصر العربية'
                : '100% Secure Gateway, Arab Republic of Egypt'}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
