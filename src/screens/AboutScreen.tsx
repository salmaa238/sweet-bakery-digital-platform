/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Award, Shield, Users, Heart, Sprout } from 'lucide-react';
import { useApp } from '../context/AppContext.js';

export default function AboutScreen() {
  const { t, language } = useApp();

  return (
    <div id="about-screen" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 animate-fade-in">
      
      {/* 1. Header & Intro */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-gold-600 font-bold text-xs uppercase tracking-widest block">
            {language === 'ar' ? 'رحلتنا الحرفية' : 'Our Artisan Journey'}
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-stone-900 leading-tight">
            {t('aboutTitle')}
          </h1>
          <p className="text-stone-600 text-sm md:text-base leading-relaxed">
            {t('aboutText1')}
          </p>
          <p className="text-stone-600 text-sm md:text-base leading-relaxed">
            {t('aboutText2')}
          </p>
        </div>
        
        {/* About Image Frame */}
        <div className="relative rounded-2xl overflow-hidden shadow-xl min-h-[350px] bg-stone-100 border border-stone-200">
          <img
            src="/src/assets/images/hero_bakery_cairo_1783338268142.jpg"
            alt="Artisan bakery Cairo"
            className="absolute inset-0 w-full h-full object-cover filter brightness-95"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* 2. Values bento grid */}
      <div className="space-y-8 bg-stone-50 p-10 md:p-14 rounded-2xl border border-stone-100">
        <div className="text-center space-y-2">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-stone-900">
            {t('ourValues')}
          </h2>
          <p className="text-stone-500 text-xs md:text-sm">
            {language === 'ar' ? 'القيم التي نخبزها في طيات معجناتنا يومياً.' : 'The high principles baked into our craft every morning.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          {/* Quality */}
          <div className="bg-white p-6 rounded-xl border border-stone-100 space-y-4 shadow-2xs">
            <div className="w-12 h-12 bg-gold-50 text-gold-600 rounded-full flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-stone-900">{t('qualityVal')}</h3>
            <p className="text-stone-500 text-xs leading-relaxed">{t('qualityValDesc')}</p>
          </div>

          {/* Fusion */}
          <div className="bg-white p-6 rounded-xl border border-stone-100 space-y-4 shadow-2xs">
            <div className="w-12 h-12 bg-gold-50 text-gold-600 rounded-full flex items-center justify-center">
              <Sprout className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-stone-900">{t('innovationVal')}</h3>
            <p className="text-stone-500 text-xs leading-relaxed">{t('innovationValDesc')}</p>
          </div>

          {/* Love */}
          <div className="bg-white p-6 rounded-xl border border-stone-100 space-y-4 shadow-2xs">
            <div className="w-12 h-12 bg-gold-50 text-gold-600 rounded-full flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-stone-900">
              {language === 'ar' ? 'الضيافة الودودة' : 'Warm Hearted Hospitality'}
            </h3>
            <p className="text-stone-500 text-xs leading-relaxed">
              {language === 'ar' 
                ? 'محبون للتفاصيل ونسعى لإسعادكم بمجرد تخطي عتبة باب فرعنا.' 
                : 'Dedicated to greeting every customer with genuine warmth and personal attention.'}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
