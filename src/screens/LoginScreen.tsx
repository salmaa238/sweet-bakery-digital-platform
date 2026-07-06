/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { KeyRound, Mail, User, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext.js';

export default function LoginScreen() {
  const { t, language, login } = useApp();
  const navigate = useNavigate();

  // Mode tab: 'login' or 'register'
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  // Input states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (activeTab === 'register' && !name)) {
      setErrorMsg(language === 'ar' ? 'يرجى ملء كافة البيانات' : 'Please fill all required inputs');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    const endpoint = activeTab === 'login' ? '/api/auth/login' : '/api/auth/register';
    const payload = activeTab === 'login' 
      ? { email, password } 
      : { name, email, password };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMsg(activeTab === 'login' ? t('loginSuccess') : t('registerSuccess'));
        login(data.token, data.user);
        
        // Redirect
        setTimeout(() => {
          if (data.user.isAdmin) {
            navigate('/admin');
          } else {
            navigate('/');
          }
        }, 1200);
      } else {
        setErrorMsg(data.error || (language === 'ar' ? 'فشلت المعاملة. يرجى مراجعة البيانات.' : 'Authentication failed. Please verify credentials.'));
      }
    } catch (err) {
      console.error('Auth request error:', err);
      setErrorMsg(language === 'ar' ? 'خطأ في الاتصال بالخادم الكلي' : 'Server connection error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="login-screen" className="max-w-md mx-auto px-4 py-16 space-y-8 animate-fade-in">
      
      {/* 1. Header Card */}
      <div className="text-center space-y-2">
        <h1 className="font-serif text-3xl font-bold text-stone-900">
          {activeTab === 'login' ? t('login') : t('register')}
        </h1>
        <p className="text-stone-500 text-xs">
          {activeTab === 'login'
            ? (language === 'ar' ? 'مرحباً بعودتك! سجل الدخول لمتابعة حجوزاتك وطلباتك.' : 'Welcome back! Login to trace your fresh bread bookings.')
            : (language === 'ar' ? 'سجل حسابك الجديد لطلب الحلويات وتتبع الشحنات.' : 'Create your account to order bespoke cakes online.')}
        </p>
      </div>

      {/* 2. Form container card */}
      <div className="bg-white border border-stone-100 rounded-2xl shadow-sm overflow-hidden p-8 space-y-6">
        
        {/* Tab Selector buttons */}
        <div className="flex border-b border-stone-100 pb-4">
          <button
            id="tab-login"
            onClick={() => { setActiveTab('login'); setErrorMsg(''); setSuccessMsg(''); }}
            className={`flex-1 text-center pb-2 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'login'
                ? 'border-gold-600 text-gold-700'
                : 'border-transparent text-stone-400 hover:text-stone-600'
            }`}
          >
            {t('login')}
          </button>
          <button
            id="tab-register"
            onClick={() => { setActiveTab('register'); setErrorMsg(''); setSuccessMsg(''); }}
            className={`flex-1 text-center pb-2 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'register'
                ? 'border-gold-600 text-gold-700'
                : 'border-transparent text-stone-400 hover:text-stone-600'
            }`}
          >
            {t('register')}
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {successMsg && (
            <div className="flex items-center space-x-2 space-x-reverse bg-green-50 border border-green-150 text-green-800 p-3.5 rounded-lg text-xs font-semibold">
              <CheckCircle2 className="w-4.5 h-4.5 text-green-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="bg-red-50 border border-red-150 text-red-800 p-3.5 rounded-lg text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          {/* Name Field (register only) */}
          {activeTab === 'register' && (
            <div className="space-y-1.5">
              <label className="text-2xs font-bold text-stone-700 uppercase tracking-wider">{t('namePlace')} *</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder={language === 'ar' ? 'أدخل اسمك بالكامل' : 'Enter full name'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-stone-200 rounded-lg text-sm bg-stone-50/50 focus:outline-none focus:border-gold-500"
                />
                <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
              </div>
            </div>
          )}

          {/* Email Field */}
          <div className="space-y-1.5">
            <label className="text-2xs font-bold text-stone-700 uppercase tracking-wider">{t('emailPlace')} *</label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-stone-200 rounded-lg text-sm bg-stone-50/50 focus:outline-none focus:border-gold-500"
              />
              <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <label className="text-2xs font-bold text-stone-700 uppercase tracking-wider">{t('passPlace')} *</label>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-stone-200 rounded-lg text-sm bg-stone-50/50 focus:outline-none focus:border-gold-500"
              />
              <KeyRound className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            </div>
          </div>

          {/* Submit */}
          <button
            id="auth-submit-btn"
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-700 hover:to-gold-600 text-white font-semibold rounded-lg text-sm shadow-md shadow-gold-500/10 transition-colors cursor-pointer"
          >
            {isLoading ? t('loading') : (activeTab === 'login' ? t('login') : t('register'))}
          </button>
        </form>

        {/* Toggle Mode button */}
        <div className="text-center pt-2">
          <button
            onClick={() => {
              setActiveTab(activeTab === 'login' ? 'register' : 'login');
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className="text-2xs font-bold text-gold-600 hover:underline cursor-pointer"
          >
            {activeTab === 'login' ? t('notRegistered') : t('alreadyRegistered')}
          </button>
        </div>

      </div>

      {/* 3. Helper Seeds Box (Required for Admin Test access) */}
      <div id="admin-seed-notice" className="bg-amber-50/70 border border-amber-200/50 p-4 rounded-xl flex items-start space-x-3 space-x-reverse">
        <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-bold text-amber-900 text-xs">{t('adminNotice')}</h4>
          <p className="text-amber-700 text-3xs leading-relaxed">
            {language === 'ar' 
              ? 'يمكنك تسجيل الدخول كمدير لمشاهدة المبيعات وتحديث حالات الطلبات، حجز الطاولات، والتورطات المخصصة.' 
              : 'Sign in as admin to manage active table reservation requests, commissions, and products.'}
          </p>
        </div>
      </div>

    </div>
  );
}
