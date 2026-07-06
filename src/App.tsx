/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext.js';
import Header from './components/Header.js';
import Footer from './components/Footer.js';

// Screens
import HomeScreen from './screens/HomeScreen.js';
import MenuScreen from './screens/MenuScreen.js';
import ReservationScreen from './screens/ReservationScreen.js';
import CustomOrdersScreen from './screens/CustomOrdersScreen.js';
import AboutScreen from './screens/AboutScreen.js';
import DeliveryScreen from './screens/DeliveryScreen.js';
import ContactScreen from './screens/ContactScreen.js';
import LoginScreen from './screens/LoginScreen.js';
import CartScreen from './screens/CartScreen.js';
import AdminScreen from './screens/AdminScreen.js';
import DesignSystemScreen from './screens/DesignSystemScreen.js';

function Layout({ children }: { children: React.ReactNode }) {
  const { language } = useApp();
  const dir = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <div dir={dir} className="min-h-screen flex flex-col bg-stone-50 text-stone-900 selection:bg-gold-500 selection:text-white font-sans antialiased">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/menu" element={<MenuScreen />} />
            <Route path="/reservation" element={<ReservationScreen />} />
            <Route path="/custom-orders" element={<CustomOrdersScreen />} />
            <Route path="/about" element={<AboutScreen />} />
            <Route path="/delivery" element={<DeliveryScreen />} />
            <Route path="/contact" element={<ContactScreen />} />
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/cart" element={<CartScreen />} />
            <Route path="/admin" element={<AdminScreen />} />
            <Route path="/design-system" element={<DesignSystemScreen />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}
