/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { Product, Order, Reservation, CustomOrder, User } from './types.js';

const DB_FILE = path.join(process.cwd(), 'db.json');

interface DBSchema {
  users: User[];
  products: Product[];
  orders: Order[];
  reservations: Reservation[];
  customOrders: CustomOrder[];
}

// Seed admin account
const ADMIN_EMAIL = 'admin@sweetbakery.com';
const ADMIN_PASSWORD_HASH = bcrypt.hashSync('admin123', 10);

// Seed Products
const SEED_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: { ar: 'كرواسون زبدة فرنسي', en: 'French Butter Croissant' },
    description: {
      ar: 'كرواسون هش ومقرمش مخبوز بالزبدة الفرنسية الفاخرة يومياً.',
      en: 'Flaky, golden, and layered croissant baked daily with premium French butter.'
    },
    price: 35,
    category: 'bread_pastries',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    popular: true
  },
  {
    id: 'prod-2',
    name: { ar: 'خبز فرنسي (باجيت)', en: 'French Bread (Baguette)' },
    description: {
      ar: 'خبز فرنسي تقليدي مقرمش من الخارج وطري من الداخل.',
      en: 'Traditional crispy French baguette, soft on the inside and perfect for sandwiches.'
    },
    price: 25,
    category: 'bread_pastries',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    inStock: true
  },
  {
    id: 'prod-3',
    name: { ar: 'تورتة الشوكولاتة الفاخرة', en: 'Chocolate Fudge Cake' },
    description: {
      ar: 'تورتة غنية بكريمة الشوكولاتة الداكنة مغطاة بطبقة جناش ناعمة وقطع الذهب القابلة للأكل.',
      en: 'Rich chocolate cake layered with dark chocolate fudge, topped with smooth glaze and gold flakes.'
    },
    price: 450,
    category: 'cakes',
    image: '/src/assets/images/chocolate_cake_eg_1783338282072.jpg',
    inStock: true,
    popular: true
  },
  {
    id: 'prod-4',
    name: { ar: 'تورتة أعياد الميلاد الكلاسيكية', en: 'Signature Birthday Cake' },
    description: {
      ar: 'تورتة عيد ميلاد أنيقة مكونة من طبقتين بنكهة الفانيليا الغنية والتوت، مزينة بالورود اليدوية.',
      en: 'Elegant two-tiered vanilla berry cake with beautiful handcrafted floral designs and gold touches.'
    },
    price: 850,
    category: 'cakes',
    image: '/src/assets/images/birthday_cake_eg_1783338296370.jpg',
    inStock: true
  },
  {
    id: 'prod-5',
    name: { ar: 'كب كيك ريد فيلفيت', en: 'Red Velvet Cupcake' },
    description: {
      ar: 'كب كيك مخملي أحمر رقيق مغطى بكريمة الجبن الغنية والناعمة.',
      en: 'Fluffy red velvet cupcake crowned with decadent cream cheese frosting.'
    },
    price: 40,
    category: 'cakes',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80',
    inStock: true
  },
  {
    id: 'prod-6',
    name: { ar: 'علبة كوكيز فاخرة (مشكل)', en: 'Luxury Cookies Box' },
    description: {
      ar: 'تشكيلة فاخرة من الكوكيز الغربية والشرقية تشمل الكعك المصري، البيتي فور، والشكولاتة.',
      en: 'Premium assortment of oriental and western cookies including traditional Egyptian Kahk and petit fours.'
    },
    price: 180,
    category: 'cookies',
    image: '/src/assets/images/cookies_box_eg_1783338311246.jpg',
    inStock: true,
    popular: true
  },
  {
    id: 'prod-7',
    name: { ar: 'قهوة أمريكانو ساخنة', en: 'Americano Coffee' },
    description: {
      ar: 'إسبريسو غني مضاعف مع الماء الساخن لحصول على فنجان متوازن وقوي.',
      en: 'Rich double-shot espresso blended with hot water for a balanced, full-bodied morning cup.'
    },
    price: 60,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80',
    inStock: true
  },
  {
    id: 'prod-8',
    name: { ar: 'شاي أخضر بالنعناع', en: 'Green Tea with Mint' },
    description: {
      ar: 'شاي أخضر نقي ومنعش مضاف إليه أوراق النعناع البلدي الطازجة.',
      en: 'Pure premium green tea brewed with fresh local Egyptian mint leaves.'
    },
    price: 35,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
    inStock: true
  }
];

export function readDB(): DBSchema {
  try {
    if (!fs.existsSync(DB_FILE)) {
      const initialDB: DBSchema = {
        users: [
          {
            id: 'user-admin',
            name: 'سويت بيكري - المدير',
            email: ADMIN_EMAIL,
            passwordHash: ADMIN_PASSWORD_HASH,
            isAdmin: true
          }
        ],
        products: SEED_PRODUCTS,
        orders: [],
        reservations: [],
        customOrders: []
      };
      fs.writeFileSync(DB_FILE, JSON.stringify(initialDB, null, 2), 'utf-8');
      return initialDB;
    }
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading database file, using empty memory DB:', err);
    return {
      users: [],
      products: SEED_PRODUCTS,
      orders: [],
      reservations: [],
      customOrders: []
    };
  }
}

export function writeDB(db: DBSchema): void {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing database file:', err);
  }
}
