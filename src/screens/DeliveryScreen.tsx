/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Truck, Wallet, CheckCircle2, ShoppingBag, Clock, ShieldCheck, Landmark } from 'lucide-react';
import { useApp } from '../context/AppContext.js';
import { Order } from '../types.js';

export default function DeliveryScreen() {
  const { t, language, token, user } = useApp();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchUserOrders = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const response = await fetch('/api/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
      }
    } catch (err) {
      console.error('Error fetching delivery orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserOrders();
  }, [token]);

  return (
    <div id="delivery-screen" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 animate-fade-in">
      
      {/* 1. Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-stone-900">
          {t('deliveryTitle')}
        </h1>
        <p className="text-stone-500 text-sm md:text-base leading-relaxed">
          {t('deliverySubtitle')}
        </p>
      </div>

      {/* 2. Delivery Zones and Payments split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Left: Delivery Zones Info */}
        <div className="bg-white border border-stone-100 rounded-2xl p-8 shadow-sm space-y-6">
          <h3 className="font-serif text-xl font-bold text-stone-900 flex items-center gap-2">
            <Truck className="w-5 h-5 text-gold-600" />
            <span>{t('deliveryAreas')}</span>
          </h3>

          <div className="space-y-4 text-xs text-stone-600">
            <div className="p-4 bg-stone-50 rounded-lg space-y-2">
              <h4 className="font-bold text-stone-800 text-sm">📍 {language === 'ar' ? 'المنطقة الأولى (توصيل فوري - خلال 60 دقيقة)' : 'Zone 1 (Express - within 60 mins)'}</h4>
              <p className="text-stone-500 leading-relaxed">{t('cairoZones')}</p>
              <p className="text-gold-700 font-semibold">{language === 'ar' ? 'سعر التوصيل: 25 ج.م' : 'Delivery fee: 25 EGP'}</p>
            </div>

            <div className="p-4 bg-stone-50 rounded-lg space-y-2">
              <h4 className="font-bold text-stone-800 text-sm">📍 {language === 'ar' ? 'المنطقة الثانية (خلال 90 دقيقة)' : 'Zone 2 (Standard - within 90 mins)'}</h4>
              <p className="text-stone-500 leading-relaxed">{t('gizaZones')}</p>
              <p className="text-gold-700 font-semibold">{language === 'ar' ? 'سعر التوصيل: 45 ج.م' : 'Delivery fee: 45 EGP'}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-stone-400 text-xs mt-4">
            <Clock className="w-4 h-4 text-gold-500" />
            <span>
              {language === 'ar' 
                ? 'تتوفر خدمة التوصيل يومياً من الساعة 8:00 صباحاً حتى الساعة 10:30 مساءً.' 
                : 'Delivery operators are active daily from 8:00 AM to 10:30 PM.'}
            </span>
          </div>
        </div>

        {/* Right: Payment Channels Info */}
        <div className="bg-white border border-stone-100 rounded-2xl p-8 shadow-sm space-y-6">
          <h3 className="font-serif text-xl font-bold text-stone-900 flex items-center gap-2">
            <Wallet className="w-5 h-5 text-gold-600" />
            <span>{t('paymentMethods')}</span>
          </h3>

          <div className="space-y-4">
            {/* COD */}
            <div className="flex items-start gap-3 p-3 bg-stone-50 rounded-lg">
              <div className="p-1.5 bg-white border border-stone-100 rounded text-stone-700 font-bold text-xs">
                COD
              </div>
              <div>
                <h4 className="font-bold text-stone-800 text-sm">{t('paymentCod')}</h4>
                <p className="text-stone-500 text-2xs leading-relaxed mt-0.5">
                  {language === 'ar' ? 'ادفع نقداً لمندوبنا الودود مباشرة عند استلام الطلب دافئاً.' : 'Pay cash to our courier directly upon receiving your fresh goodies.'}
                </p>
              </div>
            </div>

            {/* Vodafone Cash */}
            <div className="flex items-start gap-3 p-3 bg-stone-50 rounded-lg">
              <div className="p-1.5 bg-red-50 text-red-700 border border-red-100 rounded text-xs font-bold whitespace-nowrap">
                {language === 'ar' ? 'محفظة' : 'Wallet'}
              </div>
              <div>
                <h4 className="font-bold text-stone-800 text-sm">{t('paymentVodafone')}</h4>
                <p className="text-stone-500 text-2xs leading-relaxed mt-1">
                  {t('vodafoneDetails')}
                </p>
              </div>
            </div>

            {/* InstaPay */}
            <div className="flex items-start gap-3 p-3 bg-stone-50 rounded-lg">
              <div className="p-1.5 bg-cyan-50 text-cyan-800 border border-cyan-100 rounded text-xs font-bold whitespace-nowrap">
                InstaPay
              </div>
              <div>
                <h4 className="font-bold text-stone-800 text-sm">{t('paymentInstapay')}</h4>
                <p className="text-stone-500 text-2xs leading-relaxed mt-1">
                  {t('instapayDetails')}
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 3. Live Tracking Panel of Previous Orders */}
      {token && (
        <div id="live-orders-tracking-panel" className="bg-white border border-stone-100 rounded-2xl p-8 md:p-10 shadow-sm space-y-6">
          <h3 className="font-serif text-xl font-bold text-stone-900 border-b border-stone-50 pb-4 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-gold-600" />
            <span>{language === 'ar' ? 'تتبع طلبات التوصيل الخاصة بك' : 'Live Order Tracking Hub'}</span>
          </h3>

          {loading ? (
            <div className="flex items-center justify-center py-10">
              <div className="w-8 h-8 border-4 border-gold-200 border-t-gold-600 rounded-full animate-spin" />
            </div>
          ) : orders.length === 0 ? (
            <p className="text-stone-400 text-sm italic">
              {language === 'ar' 
                ? 'لم تقم بإجراء أي طلبات شحن من هذا الحساب حتى الآن.' 
                : 'No delivery orders found for this account.'}
            </p>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order.id} className="border border-stone-100 rounded-xl p-6 space-y-4 hover:border-stone-200 transition-colors bg-stone-50/20">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-stone-50">
                    <div className="space-y-1">
                      <h4 className="font-bold text-stone-900 text-sm">
                        {language === 'ar' ? 'طلب رقم:' : 'Order ID:'} <span className="font-mono text-gold-700">#{order.id}</span>
                      </h4>
                      <p className="text-stone-400 text-3xs">
                        {new Date(order.createdAt).toLocaleString(language === 'ar' ? 'ar-EG' : 'en-US')}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`inline-block px-3 py-1 rounded-full text-2xs font-semibold ${
                        order.status === 'Delivered' 
                          ? 'bg-green-50 text-green-700 border border-green-200' 
                          : order.status === 'Cancelled'
                          ? 'bg-red-50 text-red-700 border border-red-200'
                          : order.status === 'Out for Delivery'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200 font-bold animate-pulse'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {order.status === 'Pending' && t('statusPending')}
                        {order.status === 'Preparing' && t('statusPreparing')}
                        {order.status === 'Out for Delivery' && t('statusDelivering')}
                        {order.status === 'Delivered' && t('statusDelivered')}
                        {order.status === 'Cancelled' && t('statusCancelled')}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-stone-600">
                    {/* Items Purchased */}
                    <div className="space-y-1.5">
                      <h5 className="font-bold text-stone-800">{language === 'ar' ? 'العناصر المشتراة' : 'Items Ordered'}</h5>
                      <ul className="space-y-1 list-disc list-inside text-stone-500">
                        {order.items.map((item, idx) => (
                          <li key={idx}>
                            {item.name[language]} (x{item.quantity})
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Delivery Address */}
                    <div className="space-y-1.5">
                      <h5 className="font-bold text-stone-800">{language === 'ar' ? 'عنوان وشخص الشحن' : 'Shipping Details'}</h5>
                      <p className="text-stone-500">{order.name} - {order.phone}</p>
                      <p className="text-stone-400 leading-relaxed mt-0.5">{order.address}, {order.city}</p>
                    </div>

                    {/* Payment Status */}
                    <div className="space-y-1.5">
                      <h5 className="font-bold text-stone-800">{language === 'ar' ? 'تفاصيل الدفع والتكلفة' : 'Payment & Pricing'}</h5>
                      <p className="text-stone-500 font-medium">{order.paymentMethod}</p>
                      <p className="font-bold text-sm text-gold-700 mt-1">
                        {order.totalPrice} {t('currency')}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
