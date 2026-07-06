/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2, MapPin, CreditCard, ChevronRight, CheckCircle2, Ticket } from 'lucide-react';
import { useApp } from '../context/AppContext.js';
import { PaymentMethod } from '../types.js';

export default function CartScreen() {
  const { t, language, cart, updateCartQuantity, removeFromCart, clearCart, cartTotal, token, user } = useApp();
  const navigate = useNavigate();

  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Heliopolis, Cairo');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Cash on Delivery');
  const [paymentDetails, setPaymentDetails] = useState('');
  const [notes, setNotes] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successOrder, setSuccessOrder] = useState<any | null>(null);

  // Pre-populate fields
  useEffect(() => {
    if (user) {
      setName(user.name);
    }
  }, [user]);

  // Cairo shipping price list
  const shippingPrice = cartTotal > 0 ? (city.includes('Giza') || city.includes('الجيزة') ? 45 : 25) : 0;
  const grandTotal = cartTotal + shippingPrice;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!name || !phone || !address || !city) {
      setErrorMsg(language === 'ar' ? 'يرجى ملء بيانات الشحن الأساسية' : 'Please complete primary shipping inputs');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    const payload = {
      name,
      phone,
      address,
      city,
      paymentMethod,
      paymentDetails,
      notes,
      items: cart.map(item => ({
        productId: item.product.id,
        quantity: item.quantity
      }))
    };

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessOrder(data);
        clearCart(); // flush local cart
      } else {
        setErrorMsg(data.error || (language === 'ar' ? 'فشل حجز الطلب. يرجى مراجعة البيانات.' : 'Checkout error. Please verify input detail.'));
      }
    } catch (err) {
      console.error('Checkout error:', err);
      setErrorMsg(language === 'ar' ? 'خطأ في الاتصال بالشبكة' : 'Server network error');
    } finally {
      setIsLoading(false);
    }
  };

  // 1. Success Checkout Screen
  if (successOrder) {
    return (
      <div id="checkout-success" className="max-w-xl mx-auto px-4 py-16 text-center space-y-8 animate-fade-in">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-50 text-green-600 rounded-full border-2 border-green-200">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        
        <div className="space-y-3">
          <h1 className="font-serif text-3xl font-bold text-stone-900">{language === 'ar' ? 'شكراً لطلبك الجميل!' : 'Your Order is Confirmed!'}</h1>
          <p className="text-stone-500 text-sm">
            {t('orderSuccessMsg')} <span className="font-mono font-bold text-gold-700 text-base">#{successOrder.id}</span>
          </p>
          <p className="text-stone-400 text-2xs leading-relaxed max-w-sm mx-auto">
            {language === 'ar' 
              ? 'لقد أرسلنا تفاصيل طلبك للمطبخ لبدء العجن والخبز فوراً. سنقوم بالتوصيل لك دافئاً ولذيداً!' 
              : 'Our bakers have received your receipt and will begin rolling the dough immediately. We deliver hot and fresh!'}
          </p>
        </div>

        <div className="bg-white border border-stone-150 p-6 rounded-2xl space-y-4 shadow-2xs max-w-sm mx-auto text-xs text-stone-600">
          <div className="flex justify-between border-b border-stone-50 pb-2">
            <span>{language === 'ar' ? 'الإجمالي الكلي للطلب' : 'Grand Total Paid'}</span>
            <span className="font-bold text-gold-700">{successOrder.totalPrice} {t('currency')}</span>
          </div>
          <div className="flex justify-between">
            <span>{language === 'ar' ? 'طريقة الدفع' : 'Payment Mode'}</span>
            <span className="font-medium">{successOrder.paymentMethod}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/delivery"
            className="w-full sm:w-auto px-6 py-3 bg-stone-900 hover:bg-gold-600 text-white rounded font-semibold text-sm transition-colors"
          >
            {language === 'ar' ? 'تتبع الشحنة الآن' : 'Track Shipments'}
          </Link>
          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-3 bg-stone-50 hover:bg-stone-100 text-stone-700 rounded font-semibold text-sm transition-colors"
          >
            {language === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
          </Link>
        </div>
      </div>
    );
  }

  // 2. Empty Cart layout
  if (cart.length === 0) {
    return (
      <div id="empty-cart-view" className="max-w-2xl mx-auto px-4 py-24 text-center space-y-6 animate-fade-in">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-stone-50 text-stone-400 rounded-full">
          <ShoppingCart className="w-8 h-8" />
        </div>
        <p className="text-stone-500 text-sm md:text-base leading-relaxed">
          {t('emptyCart')}
        </p>
        <div>
          <Link
            to="/menu"
            className="inline-flex items-center space-x-1.5 space-x-reverse px-6 py-3 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-700 hover:to-gold-600 text-white rounded font-bold text-sm transition-colors"
          >
            <span>{t('exploreMenu')}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div id="cart-screen" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fade-in">
      
      {/* Header */}
      <div className="border-b border-stone-100 pb-5">
        <h1 className="font-serif text-3xl font-bold text-stone-900 flex items-center gap-2">
          <ShoppingCart className="w-8 h-8 text-gold-600" />
          <span>{t('cartTitlePage')}</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Cart items list */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white border border-stone-100 rounded-2xl shadow-sm p-6 space-y-6">
            <h3 className="font-serif text-lg font-bold text-stone-900">
              {language === 'ar' ? 'أصناف معجناتك المحددة' : 'Selected Delicacies'} ({cart.length})
            </h3>

            <div className="divide-y divide-stone-50">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-4 py-4 first:pt-0 last:pb-0 items-center">
                  <img
                    src={item.product.image}
                    alt={item.product.name[language]}
                    className="w-16 h-16 rounded-lg object-cover bg-stone-50 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="flex-grow space-y-1">
                    <h4 className="font-semibold text-stone-900 text-sm line-clamp-1">{item.product.name[language]}</h4>
                    <span className="text-xs font-medium text-gold-700">{item.product.price} {t('currency')}</span>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex items-center border border-stone-200 rounded">
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                      className="px-2 py-1 text-stone-500 hover:text-gold-600 font-bold"
                    >
                      -
                    </button>
                    <span className="px-3 text-xs font-semibold text-stone-800">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                      className="px-2 py-1 text-stone-500 hover:text-gold-600 font-bold"
                    >
                      +
                    </button>
                  </div>

                  {/* Delete */}
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-1.5 text-stone-400 hover:text-red-500 transition-colors shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Checkout & Grand Pricing Details */}
        <div className="lg:col-span-5 bg-white border border-stone-100 rounded-2xl shadow-sm p-6 space-y-6">
          <h3 className="font-serif text-lg font-bold text-stone-900 border-b border-stone-50 pb-4">
            {t('checkoutTitle')}
          </h3>

          <form onSubmit={handleCheckout} className="space-y-4">
            
            {errorMsg && (
              <div className="bg-red-50 border border-red-150 text-red-800 p-3.5 rounded-lg text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            {/* Shipping Inputs */}
            <div className="space-y-3">
              <div className="space-y-1.5">
                <label className="text-2xs font-bold text-stone-700 uppercase tracking-wider">{t('fullName')} *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg text-xs bg-stone-50/50 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-2xs font-bold text-stone-700 uppercase tracking-wider">{t('phoneNumber')} *</label>
                <input
                  type="tel"
                  required
                  placeholder="01XXXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg text-xs bg-stone-50/50 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-2xs font-bold text-stone-700 uppercase tracking-wider">{language === 'ar' ? 'المدينة' : 'City'} *</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg text-xs bg-stone-50/50 focus:outline-none focus:border-gold-500"
                  >
                    <option value="Heliopolis, Cairo">{language === 'ar' ? 'مصر الجديدة، القاهرة' : 'Heliopolis, Cairo'}</option>
                    <option value="Nasr City, Cairo">{language === 'ar' ? 'مدينة نصر، القاهرة' : 'Nasr City, Cairo'}</option>
                    <option value="Fifth Settlement, Cairo">{language === 'ar' ? 'التجمع الخامس، القاهرة' : 'Fifth Settlement, Cairo'}</option>
                    <option value="Maadi, Cairo">{language === 'ar' ? 'المعادي، القاهرة' : 'Maadi, Cairo'}</option>
                    <option value="Dokki, Giza">{language === 'ar' ? 'الدقي، الجيزة' : 'Dokki, Giza'}</option>
                    <option value="Zayed, Giza">{language === 'ar' ? 'الشيخ زايد، الجيزة' : 'Zayed, Giza'}</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-2xs font-bold text-stone-700 uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5 text-stone-400 inline mr-1" />
                    <span>{language === 'ar' ? 'المنطقة' : 'District'} *</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={language === 'ar' ? 'المربع أو الشارع' : 'Street name'}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg text-xs bg-stone-50/50 focus:outline-none focus:border-gold-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-2xs font-bold text-stone-700 uppercase tracking-wider">{t('shippingAddress')} *</label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={language === 'ar' ? 'رقم المبنى، الشقة، الطابق والملاحظات المميزة...' : 'Building number, flat, floor, land marks...'}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg text-xs bg-stone-50/50 focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>

            {/* Payment Options */}
            <div className="space-y-3 pt-2">
              <label className="text-2xs font-bold text-stone-700 uppercase tracking-wider flex items-center gap-1">
                <CreditCard className="w-3.5 h-3.5 text-stone-400" />
                <span>{t('paymentMethodLabel')} *</span>
              </label>
              
              <div className="space-y-2">
                {['Cash on Delivery', 'Visa / Mastercard', 'Vodafone Cash', 'InstaPay'].map((method) => (
                  <label key={method} className="flex items-center space-x-2 space-x-reverse bg-stone-50 p-2.5 rounded-lg border border-stone-150 text-xs text-stone-700 cursor-pointer">
                    <input
                      type="radio"
                      name="payment_choice"
                      checked={paymentMethod === method}
                      onChange={() => { setPaymentMethod(method as PaymentMethod); setPaymentDetails(''); }}
                      className="text-gold-600 focus:ring-gold-500 cursor-pointer"
                    />
                    <span className="font-medium">
                      {method === 'Cash on Delivery' && t('paymentCod')}
                      {method === 'Visa / Mastercard' && t('paymentCard')}
                      {method === 'Vodafone Cash' && t('paymentVodafone')}
                      {method === 'InstaPay' && t('paymentInstapay')}
                    </span>
                  </label>
                ))}
              </div>

              {/* Dynamic Payment Directions */}
              {paymentMethod === 'Vodafone Cash' && (
                <div className="bg-red-50/60 border border-red-100 p-3 rounded-lg text-2xs space-y-2 text-stone-700">
                  <p className="font-semibold text-red-900">{t('paymentVodafone')}</p>
                  <p className="leading-relaxed">{t('vodafoneDetails')}</p>
                  <input
                    type="text"
                    required
                    placeholder={language === 'ar' ? 'رقم الهاتف المحول منه أو كود المعاملة' : 'Sending phone wallet or txn reference'}
                    value={paymentDetails}
                    onChange={(e) => setPaymentDetails(e.target.value)}
                    className="w-full px-3 py-1.5 border border-stone-200 bg-white rounded text-2xs focus:outline-none"
                  />
                </div>
              )}

              {paymentMethod === 'InstaPay' && (
                <div className="bg-cyan-50/65 border border-cyan-150 p-3 rounded-lg text-2xs space-y-2 text-stone-700">
                  <p className="font-semibold text-cyan-900">{t('paymentInstapay')}</p>
                  <p className="leading-relaxed">{t('instapayDetails')}</p>
                  <input
                    type="text"
                    required
                    placeholder={language === 'ar' ? 'كود مرجع المعاملة الرقمي' : 'Enter digital transaction reference'}
                    value={paymentDetails}
                    onChange={(e) => setPaymentDetails(e.target.value)}
                    className="w-full px-3 py-1.5 border border-stone-200 bg-white rounded text-2xs focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* Note */}
            <div className="space-y-1.5">
              <label className="text-2xs font-bold text-stone-700 uppercase tracking-wider">{t('specialNotes')}</label>
              <input
                type="text"
                placeholder={language === 'ar' ? 'أي ملاحظات للمندوب أو مطبخ الخبز...' : 'Any special notes...'}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-2 border border-stone-200 rounded-lg text-xs bg-stone-50/50 focus:outline-none focus:border-gold-500"
              />
            </div>

            {/* Order totals summary */}
            <div className="border-t border-stone-100 pt-4 space-y-2 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>{language === 'ar' ? 'مجموع المنتجات:' : 'Subtotal:'}</span>
                <span>{cartTotal} {t('currency')}</span>
              </div>
              <div className="flex justify-between">
                <span>{language === 'ar' ? 'قيمة الشحن والتوصيل:' : 'Delivery Shipping:'}</span>
                <span>{shippingPrice} {t('currency')}</span>
              </div>
              <div className="flex justify-between border-t border-stone-50 pt-2 text-sm font-bold text-stone-900">
                <span>{language === 'ar' ? 'الإجمالي الكلي النهائي:' : 'Order Total:'}</span>
                <span className="text-gold-700">{grandTotal} {t('currency')}</span>
              </div>
            </div>

            {/* Warn user to register/login for safe traces */}
            {!token && (
              <div className="p-3 bg-amber-50 rounded-lg text-2xs text-amber-800 border border-amber-100">
                ⚠️ {language === 'ar' 
                      ? 'أنت تتسوق كضيف. نوصي بتسجيل الدخول قبل الشحن لتتمكن من تتبع حالة التوصيل.' 
                      : 'You are checking out as Guest. We highly recommend logging in first to track your order live.'}
              </div>
            )}

            {/* Submit checkout */}
            <button
              id="confirm-checkout-btn"
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-700 hover:to-gold-600 text-white rounded font-bold text-sm shadow-md transition-colors cursor-pointer"
            >
              {isLoading ? t('loading') : t('checkoutBtn')}
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
