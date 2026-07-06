/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CalendarDays, Phone, User, Notebook, CheckCircle2, Cake, Layers, Flame, FilePenLine } from 'lucide-react';
import { useApp } from '../context/AppContext.js';
import { CustomOrder } from '../types.js';

export default function CustomOrdersScreen() {
  const { t, language, token, user } = useApp();

  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [cakeType, setCakeType] = useState('Birthday');
  const [size, setSize] = useState('1 Tier');
  const [flavor, setFlavor] = useState('Chocolate fudge');
  const [textOnCake, setTextOnCake] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [description, setDescription] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Previous custom requests
  const [customRequests, setCustomRequests] = useState<CustomOrder[]>([]);

  const fetchCustomRequests = async () => {
    if (!token) return;
    try {
      const res = await fetch('/api/custom-orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setCustomRequests(data);
      }
    } catch (err) {
      console.error('Error fetching custom requests:', err);
    }
  };

  useEffect(() => {
    fetchCustomRequests();
  }, [token]);

  // Pre-populate user details if logged in
  useEffect(() => {
    if (user) {
      setName(user.name);
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !cakeType || !size || !flavor || !deliveryDate || !description) {
      setErrorMsg(language === 'ar' ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill all required fields');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const response = await fetch('/api/custom-orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify({
          name,
          phone,
          cakeType,
          size,
          flavor,
          textOnCake,
          deliveryDate,
          description
        })
      });

      if (response.ok) {
        setSuccessMsg(t('customSuccess'));
        // Reset form
        setTextOnCake('');
        setDeliveryDate('');
        setDescription('');
        fetchCustomRequests();
      } else {
        const errData = await response.json();
        setErrorMsg(errData.error || (language === 'ar' ? 'فشل تقديم طلب الكعكة المخصصة.' : 'Failed to submit request. Please try again.'));
      }
    } catch (err) {
      console.error('Custom order submit error:', err);
      setErrorMsg(language === 'ar' ? 'خطأ في الاتصال بالخادم' : 'Server connection error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="custom-orders-screen" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 animate-fade-in">
      
      {/* 1. Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-stone-900">
          {t('customTitle')}
        </h1>
        <p className="text-stone-500 text-sm md:text-base leading-relaxed">
          {t('customSubtitle')}
        </p>
      </div>

      {/* 2. Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Gallery / Inspiration column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white border border-stone-100 rounded-2xl overflow-hidden shadow-sm p-6 space-y-4">
            <h3 className="font-serif text-lg font-bold text-stone-900">{language === 'ar' ? 'دليل التصميم والأسعار التقديرية' : 'Custom Cake Sizing & Estimates'}</h3>
            <div className="space-y-4 text-xs text-stone-600">
              <div className="flex items-start justify-between border-b border-stone-50 pb-3">
                <div>
                  <h4 className="font-semibold text-stone-800">{t('oneTier')}</h4>
                  <p className="text-stone-400 text-2xs mt-1">{language === 'ar' ? 'قطر 20 سم - مثالي للأسر الصغيرة' : '20cm diameter - perfect for intimate family gatherings.'}</p>
                </div>
                <span className="font-bold text-gold-600">350 - 500 {t('currency')}</span>
              </div>

              <div className="flex items-start justify-between border-b border-stone-50 pb-3">
                <div>
                  <h4 className="font-semibold text-stone-800">{t('twoTiers')}</h4>
                  <p className="text-stone-400 text-2xs mt-1">{language === 'ar' ? 'قطر 24 سم و 18 سم - لأعياد الميلاد والخطوبة' : '24cm & 18cm combo - ideal for engagement and larger birthday parties.'}</p>
                </div>
                <span className="font-bold text-gold-600">800 - 1200 {t('currency')}</span>
              </div>

              <div className="flex items-start justify-between pb-1">
                <div>
                  <h4 className="font-semibold text-stone-800">{t('threeTiers')}</h4>
                  <p className="text-stone-400 text-2xs mt-1">{language === 'ar' ? 'تصميم ملكي للمناسبات الكبيرة والأعراس' : 'Stately tiered cake with premium floral cascades for weddings.'}</p>
                </div>
                <span className="font-bold text-gold-600">1800+ {t('currency')}</span>
              </div>
            </div>
          </div>

          {/* Inspirational Image Card */}
          <div className="bg-stone-900 text-white rounded-2xl overflow-hidden shadow-md relative h-80">
            <img
              src="/src/assets/images/birthday_cake_eg_1783338296370.jpg"
              alt="Design Inspiration"
              className="absolute inset-0 w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/50" />
            <div className="absolute bottom-6 left-6 right-6 space-y-2">
              <h4 className="font-serif text-lg font-bold text-gold-300">
                {language === 'ar' ? 'شعارنا هو الإبداع' : 'Crafted with Passion'}
              </h4>
              <p className="text-stone-300 text-2xs leading-relaxed">
                {language === 'ar' 
                  ? 'يستخدم خبراء تزيين الكعك لدينا أجود أنواع الكريمة، الشوكولاتة البلجيكية، وعجينة السكر لتقديم تفاصيل ساحرة لكل طلب.' 
                  : 'We utilize premium Belgian chocolate, organic fruits, and artisan frosting to design custom commissions with extreme detail.'}
              </p>
            </div>
          </div>
        </div>

        {/* Input Form Column */}
        <div className="lg:col-span-7 bg-white p-8 md:p-10 border border-stone-100 rounded-2xl shadow-sm space-y-6">
          <h3 className="font-serif text-xl md:text-2xl font-bold text-stone-900 border-b border-stone-50 pb-4">
            {language === 'ar' ? 'طلب تفاصيل تورتة المناسبات الخاصة' : 'Commission Custom Cake Inquiry'}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            {successMsg && (
              <div className="flex items-center space-x-2 space-x-reverse bg-green-50 border border-green-200 text-green-800 p-4 rounded-md text-sm">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-md text-sm">
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-700 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-stone-400" />
                  <span>{t('fullName')} *</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg text-sm bg-stone-50/50 focus:outline-none focus:border-gold-500"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-700 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-stone-400" />
                  <span>{t('phoneNumber')} *</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="01XXXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg text-sm bg-stone-50/50 focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Occasion / Cake Type */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-700 flex items-center gap-1">
                  <Cake className="w-3.5 h-3.5 text-stone-400" />
                  <span>{t('cakeType')} *</span>
                </label>
                <select
                  value={cakeType}
                  onChange={(e) => setCakeType(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg text-xs bg-stone-50/50 focus:outline-none focus:border-gold-500"
                >
                  <option value="Birthday">{t('birthday')}</option>
                  <option value="Wedding">{t('wedding')}</option>
                  <option value="Graduation">{t('graduation')}</option>
                  <option value="Baby Shower">{t('babyShower')}</option>
                  <option value="Custom Event">{t('other')}</option>
                </select>
              </div>

              {/* Sizing & Tiers */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-700 flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-stone-400" />
                  <span>{t('cakeSize')} *</span>
                </label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg text-xs bg-stone-50/50 focus:outline-none focus:border-gold-500"
                >
                  <option value="1 Tier">{t('oneTier')}</option>
                  <option value="2 Tiers">{t('twoTiers')}</option>
                  <option value="3+ Tiers">{t('threeTiers')}</option>
                  <option value="Custom Dimensions">{language === 'ar' ? 'شكل هندسي مخصص' : 'Custom Shape'}</option>
                </select>
              </div>

              {/* Flavor */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-700 flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-stone-400" />
                  <span>{t('cakeFlavor')} *</span>
                </label>
                <select
                  value={flavor}
                  onChange={(e) => setFlavor(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg text-xs bg-stone-50/50 focus:outline-none focus:border-gold-500"
                >
                  <option value="Chocolate Fudge">{t('chocFudge')}</option>
                  <option value="Vanilla Berry">{t('vanillaBerry')}</option>
                  <option value="Red Velvet Cheese">{t('redVelvetCheese')}</option>
                  <option value="Lotus Caramel">{t('lotusCaramel')}</option>
                </select>
              </div>
            </div>

            {/* Custom writing text */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-stone-700 flex items-center gap-1">
                <FilePenLine className="w-3.5 h-3.5 text-stone-400" />
                <span>{language === 'ar' ? 'الكتابة على التورتة' : 'Writing on Cake'}</span>
              </label>
              <input
                type="text"
                placeholder={t('textOnCakePlace')}
                value={textOnCake}
                onChange={(e) => setTextOnCake(e.target.value)}
                className="w-full px-4 py-2 border border-stone-200 rounded-lg text-sm bg-stone-50/50 focus:outline-none focus:border-gold-500"
              />
            </div>

            {/* Required delivery date */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-stone-700 flex items-center gap-1">
                <CalendarDays className="w-3.5 h-3.5 text-stone-400" />
                <span>{t('deliveryDate')} *</span>
              </label>
              <input
                type="date"
                required
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="w-full px-4 py-2 border border-stone-200 rounded-lg text-sm bg-stone-50/50 focus:outline-none focus:border-gold-500"
              />
              <p className="text-stone-400 text-3xs mt-1">
                * {language === 'ar' 
                    ? 'يرجى تقديم الطلب قبل الموعد المطلوب بـ 48 ساعة على الأقل لمراجعة تفاصيل التصميم والتصنيع.' 
                    : 'Please order at least 48 hours in advance to allow our pastry artists to finalize your bespoke layout.'}
              </p>
            </div>

            {/* Cake description details */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-stone-700 flex items-center gap-1">
                <Notebook className="w-3.5 h-3.5 text-stone-400" />
                <span>{language === 'ar' ? 'وصف تفصيلي للتصميم' : 'Design Details & Styling instructions'} *</span>
              </label>
              <textarea
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder={t('cakeDescription')}
                className="w-full px-4 py-2 border border-stone-200 rounded-lg text-sm bg-stone-50/50 focus:outline-none focus:border-gold-500"
              />
            </div>

            {/* Submit Button */}
            <button
              id="submit-custom-cake-btn"
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-stone-900 hover:bg-gold-600 text-white rounded-md font-semibold text-sm shadow-md transition-colors cursor-pointer"
            >
              {isLoading ? t('loading') : t('customOrderBtn')}
            </button>
          </form>
        </div>

      </div>

      {/* 3. History of Custom Orders requests */}
      {token && (
        <div id="past-custom-requests-panel" className="bg-white border border-stone-100 rounded-2xl p-8 md:p-10 shadow-sm space-y-6">
          <h3 className="font-serif text-xl font-bold text-stone-900 border-b border-stone-50 pb-4">
            {language === 'ar' ? 'تاريخ طلباتك الخاصة' : 'Your Custom Commissions History'}
          </h3>

          {customRequests.length === 0 ? (
            <p className="text-stone-400 text-sm italic">
              {language === 'ar' 
                ? 'لا توجد طلبات كعكات مخصصة مسجلة بهذا الحساب حتى الآن.' 
                : 'No custom cake requests found for this account.'}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-start">
                <thead>
                  <tr className="border-b border-stone-100 text-stone-500 font-semibold">
                    <th className="py-3 px-4 text-start">{language === 'ar' ? 'رقم الطلب' : 'Request ID'}</th>
                    <th className="py-3 px-4 text-start">{language === 'ar' ? 'نوع التورتة' : 'Cake Style'}</th>
                    <th className="py-3 px-4 text-start">{t('cakeSize')}</th>
                    <th className="py-3 px-4 text-start">{t('deliveryDate')}</th>
                    <th className="py-3 px-4 text-start">{language === 'ar' ? 'السعر المقدر' : 'Price Quotation'}</th>
                    <th className="py-3 px-4 text-start">{language === 'ar' ? 'الحالة' : 'Status'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-50">
                  {customRequests.map((req) => (
                    <tr key={req.id} className="text-stone-700">
                      <td className="py-3 px-4 font-mono font-medium">{req.id}</td>
                      <td className="py-3 px-4">{req.cakeType}</td>
                      <td className="py-3 px-4 text-stone-500 text-xs">{req.size}</td>
                      <td className="py-3 px-4">{req.deliveryDate}</td>
                      <td className="py-3 px-4 font-bold text-gold-700">
                        {req.estimatedPrice && req.estimatedPrice > 0 
                          ? `${req.estimatedPrice} ${t('currency')}` 
                          : (language === 'ar' ? 'معلق للمراجعة' : 'Pending review')}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-2xs font-semibold ${
                          req.status === 'Completed' 
                            ? 'bg-green-50 text-green-700 border border-green-200' 
                            : req.status === 'Rejected'
                            ? 'bg-red-50 text-red-700 border border-red-200'
                            : req.status === 'Approved'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200 font-bold'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {req.status === 'Pending' && t('statusPending')}
                          {req.status === 'Reviewed' && t('statusReviewed')}
                          {req.status === 'Approved' && t('statusApproved')}
                          {req.status === 'Completed' && t('statusCompleted')}
                          {req.status === 'Rejected' && t('statusRejected')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
