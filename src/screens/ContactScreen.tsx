/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext.js';

export default function ContactScreen() {
  const { t, language } = useApp();

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    
    setSuccess(true);
    // Reset form
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <div id="contact-screen" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 animate-fade-in">
      
      {/* 1. Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-stone-900">
          {t('contactTitle')}
        </h1>
        <p className="text-stone-500 text-sm md:text-base leading-relaxed">
          {t('contactSubtitle')}
        </p>
      </div>

      {/* 2. Main split: details & Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Contact Coordinates */}
        <div className="lg:col-span-5 bg-white border border-stone-100 p-8 rounded-2xl shadow-sm space-y-8">
          <h3 className="font-serif text-xl font-bold text-stone-900 border-b border-stone-50 pb-4">
            {language === 'ar' ? 'بيانات الاتصال بفرع مصر الجديدة' : 'Cairo Branch Coordinates'}
          </h3>

          <div className="space-y-6">
            {/* Address */}
            <div className="flex items-start space-x-3.5 space-x-reverse">
              <div className="p-2.5 bg-gold-50 text-gold-600 rounded-lg shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-stone-800 text-xs">{t('addressLabel')}</h4>
                <p className="text-stone-500 text-xs leading-relaxed">{t('addressVal')}</p>
              </div>
            </div>

            {/* Telephone */}
            <div className="flex items-start space-x-3.5 space-x-reverse">
              <div className="p-2.5 bg-gold-50 text-gold-600 rounded-lg shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-stone-800 text-xs">{t('phoneLabel')}</h4>
                <p className="text-stone-500 text-xs leading-relaxed" dir="ltr">{t('phoneVal')}</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-3.5 space-x-reverse">
              <div className="p-2.5 bg-gold-50 text-gold-600 rounded-lg shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-stone-800 text-xs">{t('emailLabel')}</h4>
                <p className="text-stone-500 text-xs leading-relaxed">{t('emailVal')}</p>
              </div>
            </div>

            {/* Timings */}
            <div className="flex items-start space-x-3.5 space-x-reverse">
              <div className="p-2.5 bg-gold-50 text-gold-600 rounded-lg shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-stone-800 text-xs">{language === 'ar' ? 'ساعات العمل' : 'Opening Hours'}</h4>
                <p className="text-stone-500 text-xs leading-relaxed">
                  {language === 'ar' 
                    ? 'يومياً: من 7:00 صباحاً حتى 11:00 مساءً (توقيت القاهرة)' 
                    : 'Daily: 7:00 AM - 11:00 PM (Cairo Time)'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Messaging Feedback Form */}
        <div className="lg:col-span-7 bg-white p-8 md:p-10 border border-stone-100 rounded-2xl shadow-sm space-y-6">
          <h3 className="font-serif text-xl md:text-2xl font-bold text-stone-900 border-b border-stone-50 pb-4">
            {language === 'ar' ? 'أرسل لنا رسالة مباشرة' : 'Send Us a Quick Message'}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            {success && (
              <div className="flex items-center space-x-2 space-x-reverse bg-green-50 border border-green-200 text-green-800 p-4 rounded-md text-sm">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                <span>{t('msgSuccess')}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-700">{t('namePlace')} *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg text-sm bg-stone-50/50 focus:outline-none focus:border-gold-500"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-700">{t('emailPlace')} *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg text-sm bg-stone-50/50 focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>

            {/* Message Body */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-stone-700">{t('msgLabel')} *</label>
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="w-full px-4 py-2 border border-stone-200 rounded-lg text-sm bg-stone-50/50 focus:outline-none focus:border-gold-500"
              />
            </div>

            {/* Submit */}
            <button
              id="submit-contact-msg-btn"
              type="submit"
              className="flex items-center justify-center space-x-2 space-x-reverse px-6 py-3 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-700 hover:to-gold-600 text-white rounded-md font-semibold text-sm transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{t('submit')}</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
