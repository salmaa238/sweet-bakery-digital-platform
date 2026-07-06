/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Globe, User, LogOut, LayoutDashboard, Compass } from 'lucide-react';
import { useApp } from '../context/AppContext.js';

export default function Header() {
  const { language, setLanguage, t, cartCount, user, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', labelKey: 'home' },
    { path: '/menu', labelKey: 'menu' },
    { path: '/reservation', labelKey: 'reservation' },
    { path: '/custom-orders', labelKey: 'customOrders' },
    { path: '/delivery', labelKey: 'delivery' },
    { path: '/about', labelKey: 'aboutUs' },
    { path: '/contact', labelKey: 'contactUs' },
    { path: '/design-system', labelKey: 'designSystem' },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  const isLinkActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header id="app-header" className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-stone-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <Link id="brand-logo" to="/" className="flex items-center space-x-2 space-x-reverse">
            <span className="font-serif text-2xl md:text-3xl font-bold bg-gradient-to-r from-gold-700 to-gold-500 bg-clip-text text-transparent hover:opacity-90 transition-opacity">
              {t('appName')}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-6 space-x-reverse">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                id={`nav-link-${link.labelKey}`}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 relative py-2 ${
                  isLinkActive(link.path)
                    ? 'text-gold-600 font-semibold'
                    : 'text-stone-600 hover:text-gold-500'
                }`}
              >
                {t(link.labelKey)}
                {isLinkActive(link.path) && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500 rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Actions: Lang, Cart, Auth */}
          <div id="nav-actions" className="hidden lg:flex items-center space-x-4 space-x-reverse">
            {/* Language Toggle */}
            <button
              id="lang-toggle-btn"
              onClick={toggleLanguage}
              className="flex items-center space-x-1 space-x-reverse px-3 py-1.5 rounded-full border border-stone-200 text-stone-600 hover:bg-stone-50 hover:border-gold-300 transition-all text-xs font-medium cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            {/* Shopping Cart Icon */}
            <Link
              id="cart-icon-btn"
              to="/cart"
              className="relative p-2 text-stone-600 hover:text-gold-500 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-2xs font-bold leading-none text-white bg-gold-600 rounded-full transform translate-x-1 -translate-y-1 animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Admin Dashboard Entry */}
            {user?.isAdmin && (
              <Link
                id="admin-dashboard-btn"
                to="/admin"
                className="flex items-center space-x-1 space-x-reverse px-3 py-1.5 bg-amber-50 border border-amber-200 text-amber-800 rounded-md text-xs font-semibold hover:bg-amber-100 transition-colors"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>{t('adminDashboard')}</span>
              </Link>
            )}

            {/* Authentication Button */}
            {user ? (
              <div className="flex items-center space-x-2 space-x-reverse">
                <span className="text-xs font-medium text-stone-600 max-w-[100px] truncate" title={user.name}>
                  {user.name}
                </span>
                <button
                  id="logout-btn"
                  onClick={logout}
                  className="p-2 text-stone-400 hover:text-red-500 transition-colors cursor-pointer"
                  title={t('logout')}
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link
                id="login-redirect-btn"
                to="/login"
                className="flex items-center space-x-1 space-x-reverse px-4 py-2 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-700 hover:to-gold-600 text-white rounded-md text-sm font-medium transition-all shadow-sm shadow-gold-500/10 cursor-pointer"
              >
                <User className="w-4 h-4" />
                <span>{t('login')}</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu & Cart Trigger */}
          <div id="mobile-nav-controls" className="flex lg:hidden items-center space-x-3 space-x-reverse">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="p-1.5 rounded-full border border-stone-200 text-stone-600 text-2xs font-semibold"
            >
              {language === 'ar' ? 'EN' : 'عربي'}
            </button>

            {/* Cart Icon */}
            <Link
              to="/cart"
              className="relative p-2 text-stone-600 hover:text-gold-500 transition-colors"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-2xs font-bold leading-none text-white bg-gold-600 rounded-full transform translate-x-1 -translate-y-1">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-600 hover:text-gold-500 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div id="mobile-drawer" className="lg:hidden absolute top-20 left-0 w-full bg-white border-b border-stone-200 shadow-lg animate-fade-in z-40">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                  isLinkActive(link.path)
                    ? 'bg-gold-50 text-gold-700 font-semibold'
                    : 'text-stone-600 hover:bg-stone-50 hover:text-gold-600'
                }`}
              >
                {t(link.labelKey)}
              </Link>
            ))}

            <div className="pt-4 border-t border-stone-100 space-y-2">
              {user?.isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-2 space-x-reverse px-3 py-2.5 bg-amber-50 border border-amber-100 text-amber-800 rounded-md text-base font-semibold"
                >
                  <LayoutDashboard className="w-5 h-5" />
                  <span>{t('adminDashboard')}</span>
                </Link>
              )}

              {user ? (
                <div className="flex items-center justify-between px-3 py-2.5 rounded-md bg-stone-50">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <User className="w-5 h-5 text-stone-400" />
                    <span className="text-sm font-medium text-stone-700 truncate max-w-[150px]">{user.name}</span>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center space-x-1 space-x-reverse text-red-500 hover:text-red-600 text-sm font-semibold"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{t('logout')}</span>
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center space-x-2 space-x-reverse w-full px-4 py-3 bg-gradient-to-r from-gold-600 to-gold-500 text-white rounded-md text-base font-medium text-center shadow-md shadow-gold-500/10"
                >
                  <User className="w-5 h-5" />
                  <span>{t('login')}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
