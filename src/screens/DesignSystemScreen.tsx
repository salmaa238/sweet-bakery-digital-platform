/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Eye, Heart, Share2, Info, CheckCircle2, AlertTriangle, HelpCircle } from 'lucide-react';
import { useApp } from '../context/AppContext.js';

export default function DesignSystemScreen() {
  const { t, language } = useApp();

  return (
    <div id="design-system-screen" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 animate-fade-in">
      
      {/* 1. Header */}
      <div className="border-b border-stone-100 pb-5">
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-stone-900 leading-tight">
          🎨 {language === 'ar' ? 'نظام ودليل التصميم الرقمي' : 'Digital Brand Design System'}
        </h1>
        <p className="text-stone-500 text-xs mt-1 leading-relaxed">
          {language === 'ar' 
            ? 'مواصفات الهوية البصرية، الألوان، الخطوط والمكونات البرمجية الأساسية لموقع سويت بيكري الفاخر.' 
            : 'Visual identity specifications, color configurations, typography, and reusable components of Sweet Bakery.'}
        </p>
      </div>

      {/* 2. Color Palettes */}
      <div className="space-y-6">
        <h3 className="font-serif text-2xl font-bold text-stone-900 border-b border-stone-50 pb-2">
          {language === 'ar' ? '1. لوحة الألوان الفاخرة' : '1. Luxury Color Palette'}
        </h3>
        <p className="text-stone-500 text-xs">
          {language === 'ar' ? 'مستوحاة من ألوان القمح الذهبي وتورتات الشوكولاتة الغنية وتصاميم المقاهي الدافئة بالقاهرة.' : 'Inspired by golden wheat, dark chocolate fudge, and cozy warmth.'}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="space-y-1.5">
            <div className="h-20 bg-stone-900 rounded-lg shadow-sm border border-stone-200" />
            <h4 className="font-bold text-xs text-stone-900">Charcoal Slate (Dark)</h4>
            <p className="text-stone-400 text-3xs">#1c1917 | text-stone-900</p>
          </div>

          <div className="space-y-1.5">
            <div className="h-20 bg-gold-600 rounded-lg shadow-sm border border-stone-100" />
            <h4 className="font-bold text-xs text-stone-900">Egyptian Gold (Primary)</h4>
            <p className="text-stone-400 text-3xs">#a76419 | text-gold-600</p>
          </div>

          <div className="space-y-1.5">
            <div className="h-20 bg-gold-500 rounded-lg shadow-sm border border-stone-100" />
            <h4 className="font-bold text-xs text-stone-900">Champagne Gold (Accent)</h4>
            <p className="text-stone-400 text-3xs">#c17e22 | text-gold-500</p>
          </div>

          <div className="space-y-1.5">
            <div className="h-20 bg-gold-50 rounded-lg shadow-sm border border-stone-100" />
            <h4 className="font-bold text-xs text-stone-900">Warm Sand (Base)</h4>
            <p className="text-stone-400 text-3xs">#fbf7ee | bg-gold-50</p>
          </div>

          <div className="space-y-1.5">
            <div className="h-20 bg-stone-50 rounded-lg shadow-sm border border-stone-200" />
            <h4 className="font-bold text-xs text-stone-900">Soft Chalk</h4>
            <p className="text-stone-400 text-3xs">#fafaf9 | bg-stone-50</p>
          </div>
        </div>
      </div>

      {/* 3. Typography pairings */}
      <div className="space-y-6">
        <h3 className="font-serif text-2xl font-bold text-stone-900 border-b border-stone-50 pb-2">
          {language === 'ar' ? '2. عائلات الخطوط واقترانها' : '2. Typography Pairing Hierarchy'}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-stone-600 leading-relaxed">
          <div className="bg-white p-6 border border-stone-100 rounded-xl space-y-4">
            <span className="text-gold-600 font-bold uppercase tracking-widest text-3xs">Serif Font (Headers)</span>
            <h4 className="font-serif text-3xl font-bold text-stone-900">Playfair Display</h4>
            <p className="text-stone-500">
              Used strictly for elegant headlines, banner titles, and card headers to convey an editorial, luxury patisserie style.
            </p>
            <p className="font-serif text-xs italic text-stone-400">
              The quick brown fox jumps over the lazy dog (Playfair Display Regular & Bold)
            </p>
          </div>

          <div className="bg-white p-6 border border-stone-100 rounded-xl space-y-4">
            <span className="text-gold-600 font-bold uppercase tracking-widest text-3xs">Sans-Serif Font (UI & Body)</span>
            <h4 className="font-sans text-2xl font-bold text-stone-900">Cairo / Inter</h4>
            <p className="text-stone-500">
              نستخدم خط "Cairo" الحرفي والراقي لتأمين أفضل تجربة قراءة باللغة العربية والإنجليزية، وهو خط مريح للعين في الأوصاف والقوائم.
            </p>
            <p className="font-sans text-xs font-medium text-stone-400">
              أهلاً بكم في مخبز سويت الفاخر بجمهورية مصر العربية (Cairo Medium 500)
            </p>
          </div>
        </div>
      </div>

      {/* 4. Interactive elements */}
      <div className="space-y-6">
        <h3 className="font-serif text-2xl font-bold text-stone-900 border-b border-stone-50 pb-2">
          {language === 'ar' ? '3. المكونات التفاعلية وحالة الأزرار' : '3. Reusable Button Elements & Hover States'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 border border-stone-100 rounded-xl space-y-3">
            <h4 className="font-bold text-xs text-stone-700">Solid Gold Gradient</h4>
            <button className="w-full py-2 px-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-700 hover:to-gold-600 text-white font-semibold rounded text-xs transition-colors cursor-pointer">
              {t('buyNow')}
            </button>
          </div>

          <div className="bg-white p-6 border border-stone-100 rounded-xl space-y-3">
            <h4 className="font-bold text-xs text-stone-700">Dark Charcoal Outline</h4>
            <button className="w-full py-2 px-4 bg-transparent border border-stone-800 text-stone-800 hover:bg-stone-50 font-semibold rounded text-xs transition-all cursor-pointer">
              {language === 'ar' ? 'استعراض التفاصيل' : 'Secondary Action'}
            </button>
          </div>

          <div className="bg-white p-6 border border-stone-100 rounded-xl space-y-3">
            <h4 className="font-bold text-xs text-stone-700">Minimalist Ghost Card</h4>
            <button className="w-full py-2 px-4 bg-stone-50 hover:bg-stone-100 text-stone-600 hover:text-gold-600 font-semibold rounded text-xs transition-colors cursor-pointer">
              {t('cancel')}
            </button>
          </div>
        </div>
      </div>

      {/* 5. Alerts feedback system */}
      <div className="space-y-6">
        <h3 className="font-serif text-2xl font-bold text-stone-900 border-b border-stone-50 pb-2">
          {language === 'ar' ? '4. نظام الإشعارات والتنبيهات الموقعي' : '4. Notification & Alerts Context Framework'}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Success */}
          <div className="flex items-center space-x-2.5 space-x-reverse bg-green-50 border border-green-200 text-green-800 p-4 rounded-lg">
            <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
            <div>
              <p className="font-bold">{language === 'ar' ? 'إشعار نجاح (Success)' : 'Success Alert'}</p>
              <p className="text-stone-500 text-3xs mt-0.5">{language === 'ar' ? 'تم حفظ التعديلات وإدراج طلبيتك بنجاح.' : 'Your customized cake request has been submitted.'}</p>
            </div>
          </div>

          {/* Warning */}
          <div className="flex items-center space-x-2.5 space-x-reverse bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <p className="font-bold">{language === 'ar' ? 'تنبيه تحذيري (Warning)' : 'Warning Notice'}</p>
              <p className="text-stone-500 text-3xs mt-0.5">{language === 'ar' ? 'يرجى تسجيل الدخول لتسجيل وتتبع شحنة التوصيل.' : 'Sign in to review delivery dispatch histories.'}</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
