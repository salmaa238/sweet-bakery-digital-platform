/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ShoppingBag, Award, Clock, ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { useApp } from '../context/AppContext.js';

export default function HomeScreen() {
  const { t, language, menuItems, addToCart } = useApp();

  // Pick top 3 popular items
  const popularItems = menuItems.filter(p => p.popular).slice(0, 3);

  const testimonials = [
    {
      name: language === 'ar' ? 'فاطمة أحمد' : 'Fatma Ahmed',
      role: language === 'ar' ? 'من سكان مصر الجديدة' : 'Heliopolis Resident',
      comment: language === 'ar' 
        ? 'أفضل كرواسون في مصر بلا منازع! هش وخفيف جداً والزبدة فيه واضحة وطبيعية.' 
        : 'Hands down the best croissant in Cairo. So flaky and light, the pure French butter makes all the difference!',
      stars: 5
    },
    {
      name: language === 'ar' ? 'شريف الكردي' : 'Sherif El-Kourdi',
      role: language === 'ar' ? 'عميل دائم' : 'Regular Customer',
      comment: language === 'ar' 
        ? 'تورتة الشوكولاتة كانت رائعة في عيد ميلاد ابني، والخدمة كانت محترفة جداً في التوصيل.' 
        : 'The Chocolate Fudge cake was a huge hit at my son’s birthday. Professional service and prompt delivery!',
      stars: 5
    }
  ];

  return (
    <div id="home-screen" className="space-y-20 pb-16 animate-fade-in">
      
      {/* 1. Hero Banner */}
      <section id="hero-banner" className="relative bg-stone-900 text-white overflow-hidden py-24 md:py-36">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/hero_bakery_cairo_1783338268142.jpg"
            alt="Sweet Bakery Cairo storefront"
            className="w-full h-full object-cover opacity-35 filter scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/70 to-stone-950/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-start">
          <div className="max-w-2xl space-y-6 md:space-y-8">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gold-500/20 text-gold-300 border border-gold-500/30">
              📍 {language === 'ar' ? 'شارع الثورة، مصر الجديدة' : 'Al-Thawra St, Heliopolis'}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
              {t('heroTitle')}
            </h1>
            <p className="text-stone-300 text-base sm:text-lg md:text-xl leading-relaxed">
              {t('heroSubtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <Link
                id="hero-explore-btn"
                to="/menu"
                className="flex items-center justify-center space-x-2 space-x-reverse w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-700 hover:to-gold-600 text-white rounded-md text-base font-medium shadow-lg shadow-gold-600/20 transition-all transform hover:-translate-y-0.5"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>{t('exploreMenu')}</span>
              </Link>
              <Link
                id="hero-reserve-btn"
                to="/reservation"
                className="flex items-center justify-center space-x-2 space-x-reverse w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white/10 text-white border border-white/40 hover:border-white rounded-md text-base font-medium transition-all"
              >
                <Calendar className="w-5 h-5 text-gold-400" />
                <span>{t('bookNow')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Features (Natural, Fresh, Quick) */}
      <section id="core-features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-8 rounded-xl border border-stone-100 shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gold-50 text-gold-600 rounded-full">
              <Award className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-xl font-bold text-stone-900">{t('feature1Title')}</h3>
            <p className="text-stone-500 text-sm leading-relaxed">{t('feature1Desc')}</p>
          </div>

          <div className="bg-white p-8 rounded-xl border border-stone-100 shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gold-50 text-gold-600 rounded-full">
              <Clock className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-xl font-bold text-stone-900">{t('feature2Title')}</h3>
            <p className="text-stone-500 text-sm leading-relaxed">{t('feature2Desc')}</p>
          </div>

          <div className="bg-white p-8 rounded-xl border border-stone-100 shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gold-50 text-gold-600 rounded-full">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-xl font-bold text-stone-900">{t('feature3Title')}</h3>
            <p className="text-stone-500 text-sm leading-relaxed">{t('feature3Desc')}</p>
          </div>
        </div>
      </section>

      {/* 3. Signature Best Sellers / Popular Products */}
      <section id="popular-products" className="bg-stone-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-900">
              {language === 'ar' ? 'روائع الطهاة المميزة' : 'Chef’s Masterpieces'}
            </h2>
            <p className="text-stone-500 text-sm md:text-base">
              {language === 'ar' 
                ? 'جرب منتجاتنا الأكثر مبيعاً وشهرة التي يُحبها أهل القاهرة.' 
                : 'Indulge in our crowd-favorites and best-selling creations, baked fresh.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularItems.map((item) => (
              <div 
                key={item.id} 
                id={`popular-item-${item.id}`}
                className="bg-white rounded-xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
              >
                <div className="relative h-64 overflow-hidden bg-stone-100">
                  <img
                    src={item.image}
                    alt={item.name[language]}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 right-3 bg-gold-600 text-white text-xs font-semibold px-2.5 py-1 rounded">
                    {t('popularBadge')}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-bold text-stone-900">{item.name[language]}</h3>
                    <p className="text-stone-500 text-xs line-clamp-2 leading-relaxed">{item.description[language]}</p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                    <span className="font-semibold text-lg text-gold-700">
                      {item.price} {t('currency')}
                    </span>
                    <button
                      onClick={() => addToCart(item, 1)}
                      className="px-4 py-2 bg-stone-900 hover:bg-gold-600 text-white rounded text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {t('addToCart')}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              to="/menu"
              className="inline-flex items-center space-x-1.5 space-x-reverse text-gold-600 hover:text-gold-700 font-bold transition-all text-sm group"
            >
              <span>{language === 'ar' ? 'عرض القائمة الكاملة' : 'View Full Menu'}</span>
              {language === 'ar' ? (
                <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
              ) : (
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              )}
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Interactive Bento Design & Custom Cakes Block */}
      <section id="custom-orders-bento" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-900 text-white rounded-2xl overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-2">
          <div className="p-10 md:p-16 flex flex-col justify-center space-y-6">
            <span className="text-gold-400 font-semibold tracking-wide uppercase text-xs">
              {language === 'ar' ? 'استوديو التصميم الخاص' : 'Bespoke Baking Studio'}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">
              {t('customTitle')}
            </h2>
            <p className="text-stone-400 text-sm md:text-base leading-relaxed">
              {t('customSubtitle')}
            </p>
            <div className="pt-2">
              <Link
                to="/custom-orders"
                className="inline-flex items-center space-x-2 space-x-reverse px-6 py-3 bg-gold-500 hover:bg-gold-600 text-stone-950 rounded-md font-semibold text-sm transition-all shadow-md shadow-gold-500/10"
              >
                <span>{t('customOrderBtn')}</span>
                {language === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </Link>
            </div>
          </div>
          <div className="relative min-h-[300px] md:min-h-full bg-stone-800">
            <img
              src="/src/assets/images/birthday_cake_eg_1783338296370.jpg"
              alt="Custom birthday cakes"
              className="absolute inset-0 w-full h-full object-cover filter brightness-90"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* 5. Customer Testimonials */}
      <section id="testimonials" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="font-serif text-3xl font-bold text-stone-900">
            {language === 'ar' ? 'شهادات عشاق مخبزنا' : 'What Our Guests Say'}
          </h2>
          <p className="text-stone-500 text-sm">
            {language === 'ar' 
              ? 'مخبز سويت ليس مجرد طعام، بل هو تجربة عائلية دافئة نتقاسمها.' 
              : 'Our customers are our family. Here is what they think of their sweet treats.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((test, index) => (
            <div key={index} className="bg-white p-8 rounded-xl border border-stone-100 shadow-sm space-y-4">
              <div className="flex text-amber-400">
                {[...Array(test.stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-stone-600 text-sm italic leading-relaxed">"{test.comment}"</p>
              <div className="pt-2">
                <h4 className="font-bold text-stone-900 text-sm">{test.name}</h4>
                <p className="text-stone-400 text-xs">{test.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
