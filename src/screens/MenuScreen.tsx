/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Cookie, Cake, Croissant, CupSoda, ListFilter, ShoppingCart, Check } from 'lucide-react';
import { useApp } from '../context/AppContext.js';
import { ProductCategory } from '../types.js';

export default function MenuScreen() {
  const { t, language, menuItems, isLoadingMenu, addToCart } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Search query state
  const [searchQuery, setSearchQuery] = useState('');
  
  // Active Tab category state
  const activeCategory = (searchParams.get('category') || 'all') as ProductCategory | 'all';
  
  // Feedback states when user clicks "Add to Cart"
  const [addedItemFeedback, setAddedItemFeedback] = useState<Record<string, boolean>>({});

  const handleCategoryChange = (category: ProductCategory | 'all') => {
    if (category === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams);
  };

  const handleAddToCartWithFeedback = (item: any) => {
    addToCart(item, 1);
    setAddedItemFeedback(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemFeedback(prev => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  // Filter products based on active tab and search query
  const filteredProducts = menuItems.filter(product => {
    // Category check
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    
    // Search check
    const matchesSearch = 
      product.name[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const categoriesList = [
    { id: 'all', label: t('all'), icon: ListFilter },
    { id: 'bread_pastries', label: t('bread_pastries'), icon: Croissant },
    { id: 'cakes', label: t('cakes'), icon: Cake },
    { id: 'cookies', label: t('cookies_cat'), icon: Cookie },
    { id: 'drinks', label: t('drinks'), icon: CupSoda },
  ];

  return (
    <div id="menu-screen" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fade-in">
      
      {/* 1. Header Section */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-stone-900">
          {activeCategory === 'all' 
            ? t('menuTitle') 
            : categoriesList.find(c => c.id === activeCategory)?.label}
        </h1>
        <p className="text-stone-500 text-sm md:text-base">
          {t('menuSubtitle')}
        </p>
      </div>

      {/* 2. Search & Category Filter bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-stone-100 shadow-sm">
        
        {/* Search Input */}
        <div className="relative w-full md:max-w-xs">
          <input
            id="menu-search-input"
            type="text"
            placeholder={language === 'ar' ? 'ابحث عن مخبوزاتك المفضلة...' : 'Search delicious products...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
        </div>

        {/* Categories Tab list */}
        <div id="category-tabs" className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {categoriesList.map((cat) => {
            const IconComponent = cat.icon;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`category-tab-${cat.id}`}
                onClick={() => handleCategoryChange(cat.id as any)}
                className={`flex items-center space-x-1.5 space-x-reverse px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gold-600 text-white shadow-sm'
                    : 'bg-stone-50 text-stone-600 hover:bg-stone-100 hover:text-gold-600'
                }`}
              >
                <IconComponent className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

      </div>

      {/* 3. Product Listing Grid */}
      {isLoadingMenu ? (
        <div className="flex flex-col items-center justify-center py-24 space-y-4">
          <div className="w-12 h-12 border-4 border-gold-200 border-t-gold-600 rounded-full animate-spin" />
          <p className="text-stone-500 text-sm font-medium">{t('loading')}</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-white rounded-xl border border-stone-100 p-16 text-center space-y-3">
          <p className="text-stone-400 text-base">{t('noItems')}</p>
          <button
            onClick={() => { setSearchQuery(''); handleCategoryChange('all'); }}
            className="text-xs font-bold text-gold-600 hover:underline cursor-pointer"
          >
            {language === 'ar' ? 'مسح التصفية وإظهار الكل' : 'Clear filters and show all'}
          </button>
        </div>
      ) : (
        <div id="product-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((item) => (
            <div
              key={item.id}
              id={`menu-item-${item.id}`}
              className="bg-white rounded-xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-md transition-all flex flex-col h-full group"
            >
              {/* Product Card Thumbnail */}
              <div className="relative h-56 overflow-hidden bg-stone-100">
                <img
                  src={item.image}
                  alt={item.name[language]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                
                {/* Popular Badge */}
                {item.popular && (
                  <span className="absolute top-3 right-3 bg-amber-500 text-stone-950 text-2xs font-bold px-2 py-0.5 rounded shadow-sm">
                    ⭐ {t('popularBadge')}
                  </span>
                )}

                {/* Stock Tag */}
                {!item.inStock && (
                  <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-2xs flex items-center justify-center">
                    <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded">
                      {t('outOfStock')}
                    </span>
                  </div>
                )}
              </div>

              {/* Product details */}
              <div className="p-5 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <h3 className="font-serif text-lg font-bold text-stone-900 line-clamp-1 group-hover:text-gold-600 transition-colors">
                      {item.name[language]}
                    </h3>
                  </div>
                  <p className="text-stone-500 text-xs leading-relaxed line-clamp-3">
                    {item.description[language]}
                  </p>
                </div>

                {/* Footer / Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-stone-50">
                  <span className="font-bold text-base text-gold-700">
                    {item.price} <span className="text-xs">{t('currency')}</span>
                  </span>
                  
                  {item.inStock ? (
                    <button
                      id={`add-btn-${item.id}`}
                      onClick={() => handleAddToCartWithFeedback(item)}
                      disabled={addedItemFeedback[item.id]}
                      className={`flex items-center space-x-1 space-x-reverse px-3 py-2 rounded text-xs font-bold transition-all cursor-pointer ${
                        addedItemFeedback[item.id]
                          ? 'bg-green-600 text-white'
                          : 'bg-stone-900 hover:bg-gold-600 text-white shadow-sm'
                      }`}
                    >
                      {addedItemFeedback[item.id] ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{t('success')}</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>{t('addToCart')}</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      disabled
                      className="px-3 py-2 bg-stone-100 text-stone-400 rounded text-xs font-bold cursor-not-allowed"
                    >
                      {t('outOfStock')}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
