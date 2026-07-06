/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { LayoutDashboard, ShoppingBag, Calendar, Cake, ShieldCheck, DollarSign, PlusCircle, Save, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext.js';
import { Order, Reservation, CustomOrder, ProductCategory } from '../types.js';

export default function AdminScreen() {
  const { t, language, token, user, refreshMenu } = useApp();

  // If not admin, display alert
  if (!user || !user.isAdmin) {
    return (
      <div id="unauthorized-admin-alert" className="max-w-md mx-auto my-20 bg-red-50 border border-red-200 text-red-800 p-8 rounded-2xl text-center space-y-4">
        <h2 className="font-serif text-xl font-bold">{language === 'ar' ? 'غير مصرح بالدخول' : 'Access Unauthorized'}</h2>
        <p className="text-stone-600 text-xs">
          {language === 'ar' 
            ? 'عذراً! هذه لوحة تحكم خاصة بإدارة مخبز سويت الفاخر فقط. يرجى تسجيل الدخول بحساب المدير.' 
            : 'Apologies! This portal is restricted to Sweet Bakery staff members. Please sign in with an admin account.'}
        </p>
      </div>
    );
  }

  // Dashboard state loading
  const [stats, setStats] = useState<any>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [customCakes, setCustomCakes] = useState<CustomOrder[]>([]);
  
  // Tab focus: 'orders' | 'reservations' | 'cakes' | 'add_product'
  const [activeControlTab, setActiveControlTab] = useState<'orders' | 'reservations' | 'cakes' | 'add_product'>('orders');

  // New product form states
  const [nameAr, setNameAr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [descAr, setDescAr] = useState('');
  const [descEn, setDescEn] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<ProductCategory>('bread_pastries');
  const [image, setImage] = useState('');
  
  // Custom price update helper states
  const [quotePrices, setQuotePrices] = useState<Record<string, string>>({});

  const [formSuccess, setFormSuccess] = useState('');
  const [formError, setFormError] = useState('');

  const fetchDashboardData = async () => {
    try {
      // Fetch stats
      const statsRes = await fetch('/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData);
      }

      // Fetch orders
      const ordersRes = await fetch('/api/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (ordersRes.ok) {
        const ordersData = await ordersRes.json();
        setOrders(ordersData);
      }

      // Fetch reservations
      const resRes = await fetch('/api/reservations', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (resRes.ok) {
        const resData = await resRes.json();
        setReservations(resData);
      }

      // Fetch custom cakes
      const customRes = await fetch('/api/custom-orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (customRes.ok) {
        const customData = await customRes.json();
        setCustomCakes(customData);
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [token]);

  // Handler: Update order shipping status
  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchDashboardData();
      }
    } catch (err) {
      console.error('Error updating order status:', err);
    }
  };

  // Handler: Update reservation booking status
  const handleUpdateResStatus = async (resId: string, status: string) => {
    try {
      const res = await fetch(`/api/reservations/${resId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchDashboardData();
      }
    } catch (err) {
      console.error('Error updating reservation:', err);
    }
  };

  // Handler: Update custom cake quotation or status
  const handleUpdateCustomCake = async (cakeId: string, status: string, isQuoteUpdate = false) => {
    try {
      const payload: any = { status };
      if (isQuoteUpdate) {
        payload.estimatedPrice = Number(quotePrices[cakeId] || 0);
        payload.status = 'Reviewed';
      }

      const res = await fetch(`/api/custom-orders/${cakeId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        fetchDashboardData();
      }
    } catch (err) {
      console.error('Error updating custom cake:', err);
    }
  };

  // Handler: Add new Menu product
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameAr || !nameEn || !price || !image) {
      setFormError(language === 'ar' ? 'يرجى ملء الاسم بالعربي والإنجليزي، السعر، ورابط الصورة' : 'Please fill out localized names, price, and image URL.');
      return;
    }

    setFormError('');
    setFormSuccess('');

    try {
      const res = await fetch('/api/menu', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          name: { ar: nameAr, en: nameEn },
          description: { ar: descAr, en: descEn },
          price: Number(price),
          category,
          image,
          inStock: true
        })
      });

      if (res.ok) {
        setFormSuccess(language === 'ar' ? 'تم إضافة المنتج الجديد بنجاح لقائمة الطعام!' : 'New product successfully added to menu list!');
        setNameAr('');
        setNameEn('');
        setDescAr('');
        setDescEn('');
        setPrice('');
        setImage('');
        refreshMenu(); // fetch update menu list
        fetchDashboardData();
      } else {
        const errData = await res.json();
        setFormError(errData.error || 'Failed to save product.');
      }
    } catch (err) {
      console.error('Add product error:', err);
      setFormError('Connection error.');
    }
  };

  return (
    <div id="admin-screen" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-in">
      
      {/* 1. Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-100 pb-5">
        <div>
          <h1 className="font-serif text-3xl font-bold text-stone-900 flex items-center gap-2">
            <LayoutDashboard className="w-8 h-8 text-gold-600" />
            <span>{t('adminOverview')}</span>
          </h1>
          <p className="text-stone-500 text-xs mt-1">
            {language === 'ar' 
              ? 'مرحباً، يمكنك مراجعة الإيرادات الكلية، إدارة حجوزات الزبائن، والطلبيات الحرفية.' 
              : 'Admin panel to track daily sales, reservations, and custom designs.'}
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-green-700 bg-green-50 px-3 py-1.5 rounded-full border border-green-200 font-semibold shrink-0">
          <ShieldCheck className="w-4 h-4 text-green-600" />
          <span>{language === 'ar' ? 'لوحة آمنة ومصدقة' : 'Authorized Admin Console'}</span>
        </div>
      </div>

      {/* 2. Stats Dashboard Cards */}
      {stats && (
        <div id="admin-stats-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Revenue */}
          <div className="bg-white p-6 border border-stone-100 rounded-2xl shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-stone-400 text-xs font-bold uppercase tracking-wider">{t('revenueStats')}</span>
              <DollarSign className="w-5 h-5 text-gold-600" />
            </div>
            <p className="text-2xl font-bold text-stone-900">{stats.totalRevenue} <span className="text-xs font-semibold">{t('currency')}</span></p>
          </div>

          {/* Deliveries */}
          <div className="bg-white p-6 border border-stone-100 rounded-2xl shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-stone-400 text-xs font-bold uppercase tracking-wider">{t('activeOrders')}</span>
              <ShoppingBag className="w-5 h-5 text-gold-600" />
            </div>
            <p className="text-2xl font-bold text-stone-900">{stats.totalOrders} <span className="text-stone-400 text-xs font-normal">({stats.pendingOrdersCount} {t('statusPending')})</span></p>
          </div>

          {/* Bookings */}
          <div className="bg-white p-6 border border-stone-100 rounded-2xl shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-stone-400 text-xs font-bold uppercase tracking-wider">{t('activeReservations')}</span>
              <Calendar className="w-5 h-5 text-gold-600" />
            </div>
            <p className="text-2xl font-bold text-stone-900">{stats.totalReservations} <span className="text-stone-400 text-xs font-normal">({stats.pendingReservationsCount} {t('statusPending')})</span></p>
          </div>

          {/* Custom Cake requests */}
          <div className="bg-white p-6 border border-stone-100 rounded-2xl shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-stone-400 text-xs font-bold uppercase tracking-wider">{t('activeCustom')}</span>
              <Cake className="w-5 h-5 text-gold-600" />
            </div>
            <p className="text-2xl font-bold text-stone-900">{stats.totalCustomOrders} <span className="text-stone-400 text-xs font-normal">({stats.pendingCustomOrdersCount} {t('statusPending')})</span></p>
          </div>
        </div>
      )}

      {/* 3. Panel Control Tabs Selector */}
      <div className="flex border-b border-stone-200 gap-1 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveControlTab('orders')}
          className={`px-5 py-2.5 rounded-t-lg font-bold text-xs whitespace-nowrap transition-colors cursor-pointer ${
            activeControlTab === 'orders'
              ? 'bg-stone-900 text-white'
              : 'text-stone-500 hover:bg-stone-50 hover:text-stone-800'
          }`}
        >
          📦 {language === 'ar' ? 'شحنات وطلبات المعجنات' : 'Bake Sales Dispatch'}
        </button>

        <button
          onClick={() => setActiveControlTab('reservations')}
          className={`px-5 py-2.5 rounded-t-lg font-bold text-xs whitespace-nowrap transition-colors cursor-pointer ${
            activeControlTab === 'reservations'
              ? 'bg-stone-900 text-white'
              : 'text-stone-500 hover:bg-stone-50 hover:text-stone-800'
          }`}
        >
          🪑 {language === 'ar' ? 'تأكيد حجوزات الطاولات' : 'Table Reservation List'}
        </button>

        <button
          onClick={() => setActiveControlTab('cakes')}
          className={`px-5 py-2.5 rounded-t-lg font-bold text-xs whitespace-nowrap transition-colors cursor-pointer ${
            activeControlTab === 'cakes'
              ? 'bg-stone-900 text-white'
              : 'text-stone-500 hover:bg-stone-50 hover:text-stone-800'
          }`}
        >
          🎂 {language === 'ar' ? 'طلبات التورتات المخصصة' : 'Custom Cake Studio'}
        </button>

        <button
          onClick={() => setActiveControlTab('add_product')}
          className={`px-5 py-2.5 rounded-t-lg font-bold text-xs whitespace-nowrap transition-colors cursor-pointer ${
            activeControlTab === 'add_product'
              ? 'bg-stone-900 text-white'
              : 'text-stone-500 hover:bg-stone-50 hover:text-stone-800'
          }`}
        >
          ➕ {t('addMenuItem')}
        </button>
      </div>

      {/* 4. Controls Content Display panel */}
      <div className="bg-white border border-stone-100 rounded-2xl shadow-sm p-6 min-h-[300px]">
        
        {/* TAB 4.1: ACTIVE SHIPMENTS ORDERS */}
        {activeControlTab === 'orders' && (
          <div className="space-y-6">
            <h3 className="font-serif text-lg font-bold text-stone-900">{language === 'ar' ? 'سجل طلبات الشحن الكلية والتحكم بالحالة' : 'Dispatched Sales Shipments'}</h3>
            {orders.length === 0 ? (
              <p className="text-stone-400 text-sm italic">{language === 'ar' ? 'لا توجد طلبيات مسجلة حتى الآن.' : 'No orders found.'}</p>
            ) : (
              <div className="divide-y divide-stone-100">
                {orders.map((ord) => (
                  <div key={ord.id} className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-stone-900 text-sm">#{ord.id}</span>
                        <span className="text-stone-400 text-3xs">({new Date(ord.createdAt).toLocaleString(language === 'ar' ? 'ar-EG' : 'en-US')})</span>
                      </div>
                      <p className="text-stone-500 text-xs font-semibold">{ord.name} - {ord.phone}</p>
                      <p className="text-stone-400 text-2xs">{ord.address}, {ord.city}</p>
                      <p className="text-stone-400 text-2xs leading-relaxed italic mt-0.5">
                        📦 {ord.items.map(item => `${item.name[language]} (x${item.quantity})`).join(', ')}
                      </p>
                      <p className="text-xs font-bold text-gold-700 pt-1">
                        💰 {ord.totalPrice} {t('currency')} | {ord.paymentMethod}
                        {ord.paymentDetails && ` (معرف: ${ord.paymentDetails})`}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <select
                        value={ord.status}
                        onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value)}
                        className="px-3 py-1.5 border border-stone-200 text-xs rounded font-semibold bg-stone-50/50"
                      >
                        <option value="Pending">{t('statusPending')}</option>
                        <option value="Preparing">{t('statusPreparing')}</option>
                        <option value="Out for Delivery">{t('statusDelivering')}</option>
                        <option value="Delivered">{t('statusDelivered')}</option>
                        <option value="Cancelled">{t('statusCancelled')}</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4.2: TABLE BOOKINGS */}
        {activeControlTab === 'reservations' && (
          <div className="space-y-6">
            <h3 className="font-serif text-lg font-bold text-stone-900">{language === 'ar' ? 'طلبات حجوزات الطاولات والتأكيد' : 'Table Booking Allocations'}</h3>
            {reservations.length === 0 ? (
              <p className="text-stone-400 text-sm italic">{language === 'ar' ? 'لا توجد حجوزات طاولات مسجلة.' : 'No reservations found.'}</p>
            ) : (
              <div className="divide-y divide-stone-100">
                {reservations.map((res) => (
                  <div key={res.id} className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-stone-900 text-sm">#{res.id}</span>
                        <span className="text-stone-400 text-3xs">({new Date(res.createdAt).toLocaleString(language === 'ar' ? 'ar-EG' : 'en-US')})</span>
                      </div>
                      <p className="text-stone-600 text-xs font-semibold">{res.name} - {res.phone}</p>
                      <p className="text-stone-500 text-2xs">
                        📅 {res.date} | ⏰ <span dir="ltr">{res.time}</span> | 👥 {res.guests} {language === 'ar' ? 'أفراد' : 'Guests'}
                      </p>
                      {res.notes && <p className="text-stone-400 text-3xs italic">📝 "{res.notes}"</p>}
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <select
                        value={res.status}
                        onChange={(e) => handleUpdateResStatus(res.id, e.target.value as any)}
                        className="px-3 py-1.5 border border-stone-200 text-xs rounded font-semibold bg-stone-50/50"
                      >
                        <option value="Pending">{t('statusPending')}</option>
                        <option value="Confirmed">{t('statusConfirmed')}</option>
                        <option value="Cancelled">{t('statusCancelled')}</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4.3: CUSTOM CAKES REVIEW & PRICING QUOTATION */}
        {activeControlTab === 'cakes' && (
          <div className="space-y-6">
            <h3 className="font-serif text-lg font-bold text-stone-900">{language === 'ar' ? 'طلبات التورت المخصصة والتسعير' : 'Custom Cake Studio Commissions'}</h3>
            {customCakes.length === 0 ? (
              <p className="text-stone-400 text-sm italic">{language === 'ar' ? 'لا توجد طلبات حلويات خاصة.' : 'No custom cake inquiries found.'}</p>
            ) : (
              <div className="divide-y divide-stone-100">
                {customCakes.map((cake) => (
                  <div key={cake.id} className="py-6 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                    <div className="space-y-2 max-w-xl">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-stone-900 text-sm">#{cake.id}</span>
                        <span className="text-stone-400 text-3xs">({new Date(cake.createdAt).toLocaleString(language === 'ar' ? 'ar-EG' : 'en-US')})</span>
                      </div>
                      
                      <p className="text-stone-700 text-xs font-semibold">👤 {cake.name} - {cake.phone}</p>
                      
                      <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-2xs text-stone-600">
                        <p><strong className="text-stone-800">{language === 'ar' ? 'الحدث:' : 'Event:'}</strong> {cake.cakeType}</p>
                        <p><strong className="text-stone-800">{language === 'ar' ? 'الحجم والطبقات:' : 'Tiers:'}</strong> {cake.size}</p>
                        <p><strong className="text-stone-800">{language === 'ar' ? 'النكهة:' : 'Flavor:'}</strong> {cake.flavor}</p>
                        <p><strong className="text-stone-800">{t('deliveryDate')}:</strong> {cake.deliveryDate}</p>
                      </div>

                      {cake.textOnCake && <p className="text-2xs font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded inline-block">✍️ "{cake.textOnCake}"</p>}
                      <p className="text-stone-500 text-xs leading-relaxed bg-stone-50 p-2.5 rounded border border-stone-100 mt-1">📝 "{cake.description}"</p>
                      
                      <div className="text-xs pt-1">
                        <strong>{language === 'ar' ? 'التسعير التقديري الحالي:' : 'Current Price Tag:'}</strong>{' '}
                        <span className="text-gold-700 font-bold text-sm">
                          {cake.estimatedPrice && cake.estimatedPrice > 0 ? `${cake.estimatedPrice} ${t('currency')}` : (language === 'ar' ? 'معلق لم يُسعر' : 'Unquoted')}
                        </span>
                      </div>
                    </div>

                    {/* Quotation action box */}
                    <div className="space-y-3 lg:text-end shrink-0 max-w-[200px] border-t lg:border-t-0 pt-4 lg:pt-0">
                      <div className="space-y-1">
                        <label className="text-3xs font-bold text-stone-700 block uppercase">{t('setPrice')}</label>
                        <div className="flex gap-1">
                          <input
                            type="number"
                            placeholder="Price in EGP"
                            value={quotePrices[cake.id] || ''}
                            onChange={(e) => setQuotePrices(prev => ({ ...prev, [cake.id]: e.target.value }))}
                            className="w-full px-2 py-1 border border-stone-200 rounded text-xs"
                          />
                          <button
                            onClick={() => handleUpdateCustomCake(cake.id, cake.status, true)}
                            className="px-2.5 py-1 bg-stone-900 hover:bg-gold-600 text-white rounded text-xs font-semibold cursor-pointer"
                          >
                            <Save className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1 pt-1">
                        <label className="text-3xs font-bold text-stone-700 block uppercase">{t('saveStatus')}</label>
                        <select
                          value={cake.status}
                          onChange={(e) => handleUpdateCustomCake(cake.id, e.target.value)}
                          className="w-full px-2 py-1 border border-stone-200 text-xs rounded font-semibold bg-stone-50/50"
                        >
                          <option value="Pending">{t('statusPending')}</option>
                          <option value="Reviewed">{t('statusReviewed')}</option>
                          <option value="Approved">{t('statusApproved')}</option>
                          <option value="Completed">{t('statusCompleted')}</option>
                          <option value="Rejected">{t('statusRejected')}</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4.4: ADD PRODUCT FORM */}
        {activeControlTab === 'add_product' && (
          <div className="max-w-2xl space-y-6">
            <h3 className="font-serif text-lg font-bold text-stone-900">{t('addMenuItem')}</h3>

            <form onSubmit={handleAddProduct} className="space-y-4">
              {formSuccess && (
                <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-md text-xs font-semibold">
                  {formSuccess}
                </div>
              )}

              {formError && (
                <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-md text-xs font-semibold">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-2xs font-bold text-stone-700 uppercase">{t('itemNameAr')} *</label>
                  <input
                    type="text"
                    required
                    value={nameAr}
                    onChange={(e) => setNameAr(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-2xs font-bold text-stone-700 uppercase">{t('itemNameEn')} *</label>
                  <input
                    type="text"
                    required
                    value={nameEn}
                    onChange={(e) => setNameEn(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-2xs font-bold text-stone-700 uppercase">{t('itemDescAr')}</label>
                  <textarea
                    rows={2}
                    value={descAr}
                    onChange={(e) => setDescAr(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-2xs font-bold text-stone-700 uppercase">{t('itemDescEn')}</label>
                  <textarea
                    rows={2}
                    value={descEn}
                    onChange={(e) => setDescEn(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-2xs font-bold text-stone-700 uppercase">{t('itemPrice')} *</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-2xs font-bold text-stone-700 uppercase">{t('itemCategory')} *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-2 py-2 border border-stone-200 rounded text-xs"
                  >
                    <option value="bread_pastries">{t('bread_pastries')}</option>
                    <option value="cakes">{t('cakes')}</option>
                    <option value="cookies">{t('cookies_cat')}</option>
                    <option value="drinks">{t('drinks')}</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-2xs font-bold text-stone-700 uppercase">{t('itemImage')} *</label>
                  <input
                    type="text"
                    required
                    placeholder="https://images.unsplash.com/..."
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded text-xs"
                  />
                </div>
              </div>

              <button
                id="add-new-product-submit"
                type="submit"
                className="flex items-center justify-center space-x-2 space-x-reverse px-5 py-2.5 bg-gold-600 hover:bg-gold-700 text-white rounded text-xs font-bold transition-colors cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{language === 'ar' ? 'حفظ وإدراج المنتج' : 'Save and Publish Product'}</span>
              </button>
            </form>
          </div>
        )}

      </div>

    </div>
  );
}
