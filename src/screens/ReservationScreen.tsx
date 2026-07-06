/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CalendarDays, Clock, Users, Phone, User, Notebook, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext.js';
import { Reservation } from '../types.js';

export default function ReservationScreen() {
  const { t, language, token, user } = useApp();

  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('2');
  const [notes, setNotes] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Previous reservations
  const [pastReservations, setPastReservations] = useState<Reservation[]>([]);

  const fetchPastReservations = async () => {
    if (!token) return;
    try {
      const res = await fetch('/api/reservations', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setPastReservations(data);
      }
    } catch (err) {
      console.error('Error fetching past reservations:', err);
    }
  };

  useEffect(() => {
    fetchPastReservations();
  }, [token]);

  // Pre-populate fields if user is logged in
  useEffect(() => {
    if (user) {
      setName(user.name);
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !date || !time || !guests) {
      setErrorMsg(language === 'ar' ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill all required fields');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify({ name, phone, date, time, guests, notes })
      });

      if (response.ok) {
        setSuccessMsg(t('reserveSuccess'));
        // Reset form except name/phone
        setDate('');
        setTime('');
        setNotes('');
        fetchPastReservations();
      } else {
        const errData = await response.json();
        setErrorMsg(errData.error || (language === 'ar' ? 'فشل حجز الطاولة. يرجى إعادة المحاولة.' : 'Failed to book table. Please try again.'));
      }
    } catch (err) {
      console.error('Reservation submission error:', err);
      setErrorMsg(language === 'ar' ? 'خطأ في الاتصال بالخادم' : 'Server connection error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="reservation-screen" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 animate-fade-in">
      
      {/* 1. Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-stone-900">
          {t('reservationTitle')}
        </h1>
        <p className="text-stone-500 text-sm md:text-base leading-relaxed">
          {t('reservationSubtitle')}
        </p>
      </div>

      {/* 2. Main split view: Form and Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Info Column */}
        <div className="lg:col-span-5 bg-stone-900 text-white rounded-2xl p-8 md:p-10 space-y-8 shadow-xl">
          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-bold text-gold-300">
              {language === 'ar' ? 'مواعيد العمل والفروع' : 'Branch Details'}
            </h3>
            <p className="text-stone-400 text-xs">
              {language === 'ar' ? 'مصر الجديدة، القاهرة' : 'Heliopolis, Cairo'}
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start space-x-4 space-x-reverse">
              <div className="p-3 bg-stone-800 rounded-lg text-gold-400">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">{language === 'ar' ? 'أوقات الحجوزات المتاحة' : 'Reservation Slots'}</h4>
                <p className="text-stone-400 text-xs mt-1 leading-relaxed">
                  {language === 'ar' 
                    ? 'يومياً: من 8:00 صباحاً حتى 10:00 مساءً' 
                    : 'Daily: 8:00 AM - 10:00 PM'}
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 space-x-reverse">
              <div className="p-3 bg-stone-800 rounded-lg text-gold-400">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">{language === 'ar' ? 'تأكيد فوري أو مكالمة' : 'Direct Booking Line'}</h4>
                <p className="text-stone-400 text-xs mt-1 leading-relaxed" dir="ltr">
                  +20 2 26900123 / +20 100 1234567
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 space-x-reverse">
              <div className="p-3 bg-stone-800 rounded-lg text-gold-400">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">{language === 'ar' ? 'المناسبات الكبيرة والتجمعات' : 'Private Gatherings & Parties'}</h4>
                <p className="text-stone-400 text-xs mt-1 leading-relaxed">
                  {language === 'ar' 
                    ? 'للمناسبات وحفلات أعياد الميلاد الكبيرة التي تزيد عن 10 أفراد، يرجى تقديم طلب حجز خاص أو الاتصال بقسم المبيعات.' 
                    : 'For celebrations, corporate team breakfasts, or groups larger than 10, please call our service line directly.'}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-stone-800 pt-6">
            <p className="text-stone-400 text-2xs italic leading-relaxed">
              * {language === 'ar' 
                  ? 'يرجى العلم أننا نحتفظ بطاولتك لمدة 15 دقيقة فقط من الوقت المحجوز.' 
                  : 'Tables are held for a maximum of 15 minutes from the reservation time.'}
            </p>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-7 bg-white p-8 md:p-10 border border-stone-100 rounded-2xl shadow-sm space-y-6">
          <h3 className="font-serif text-xl md:text-2xl font-bold text-stone-900 border-b border-stone-50 pb-4">
            {language === 'ar' ? 'تفاصيل طلب حجز الطاولة' : 'Table Booking Form'}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Success and Error Indicators */}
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
                  placeholder="010XXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg text-sm bg-stone-50/50 focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Date */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-700 flex items-center gap-1">
                  <CalendarDays className="w-3.5 h-3.5 text-stone-400" />
                  <span>{t('date')} *</span>
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg text-sm bg-stone-50/50 focus:outline-none focus:border-gold-500"
                />
              </div>

              {/* Time */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-700 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-stone-400" />
                  <span>{t('time')} *</span>
                </label>
                <input
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg text-sm bg-stone-50/50 focus:outline-none focus:border-gold-500"
                />
              </div>

              {/* Guests */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-700 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-stone-400" />
                  <span>{t('guests')} *</span>
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg text-sm bg-stone-50/50 focus:outline-none focus:border-gold-500"
                >
                  <option value="1">1 {language === 'ar' ? 'فرد' : 'Guest'}</option>
                  <option value="2">2 {language === 'ar' ? 'فردان' : 'Guests'}</option>
                  <option value="3">3 {language === 'ar' ? 'أفراد' : 'Guests'}</option>
                  <option value="4">4 {language === 'ar' ? 'أفراد' : 'Guests'}</option>
                  <option value="5">5 {language === 'ar' ? 'أفراد' : 'Guests'}</option>
                  <option value="6">6 {language === 'ar' ? 'أفراد' : 'Guests'}</option>
                  <option value="8">8 {language === 'ar' ? 'أفراد' : 'Guests'}</option>
                  <option value="10">10 {language === 'ar' ? 'أفراد' : 'Guests'}</option>
                </select>
              </div>
            </div>

            {/* Special Notes */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-stone-700 flex items-center gap-1">
                <Notebook className="w-3.5 h-3.5 text-stone-400" />
                <span>{t('specialNotes')}</span>
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder={language === 'ar' ? 'مثال: طاولة بجانب النافذة، احتفال بالذكرى السنوية، إلخ...' : 'e.g., Table near window, anniversary setup request, etc...'}
                className="w-full px-4 py-2 border border-stone-200 rounded-lg text-sm bg-stone-50/50 focus:outline-none focus:border-gold-500"
              />
            </div>

            {/* Submit Button */}
            <button
              id="submit-reservation-btn"
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-700 hover:to-gold-600 text-white rounded-md font-semibold text-sm shadow-md shadow-gold-500/10 transition-colors cursor-pointer"
            >
              {isLoading ? t('loading') : t('reserveTable')}
            </button>
          </form>
        </div>

      </div>

      {/* 3. Previous Reservations panel */}
      {token && (
        <div id="past-reservations-panel" className="bg-white border border-stone-100 rounded-2xl p-8 md:p-10 shadow-sm space-y-6">
          <h3 className="font-serif text-xl font-bold text-stone-900 border-b border-stone-50 pb-4">
            {language === 'ar' ? 'حجوزاتك السابقة' : 'Your Past Reservations'}
          </h3>

          {pastReservations.length === 0 ? (
            <p className="text-stone-400 text-sm italic">
              {language === 'ar' 
                ? 'لا توجد حجوزات سابقة مسجلة بهذا الحساب حتى الآن.' 
                : 'No past table bookings found for this account.'}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-start">
                <thead>
                  <tr className="border-b border-stone-100 text-stone-500 font-semibold">
                    <th className="py-3 px-4 text-start">{language === 'ar' ? 'رقم الحجز' : 'Booking ID'}</th>
                    <th className="py-3 px-4 text-start">{t('date')}</th>
                    <th className="py-3 px-4 text-start">{t('time')}</th>
                    <th className="py-3 px-4 text-start">{t('guests')}</th>
                    <th className="py-3 px-4 text-start">{language === 'ar' ? 'الحالة' : 'Status'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-50">
                  {pastReservations.map((res) => (
                    <tr key={res.id} className="text-stone-700">
                      <td className="py-3 px-4 font-mono font-medium">{res.id}</td>
                      <td className="py-3 px-4">{res.date}</td>
                      <td className="py-3 px-4" dir="ltr">{res.time}</td>
                      <td className="py-3 px-4">{res.guests}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-2xs font-semibold ${
                          res.status === 'Confirmed' 
                            ? 'bg-green-50 text-green-700 border border-green-200' 
                            : res.status === 'Cancelled'
                            ? 'bg-red-50 text-red-700 border border-red-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {res.status === 'Confirmed' && t('statusConfirmed')}
                          {res.status === 'Cancelled' && t('statusCancelled')}
                          {res.status === 'Pending' && t('statusPending')}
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
