/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TranslationDictionary {
  [key: string]: {
    ar: string;
    en: string;
  };
}

export const translations: TranslationDictionary = {
  // Navigation
  appName: { ar: 'مخبز سويت الفاخر', en: 'Sweet Bakery' },
  home: { ar: 'الرئيسية', en: 'Home' },
  menu: { ar: 'قائمة المأكولات', en: 'Menu' },
  bread_pastries: { ar: 'المخبوزات والمعجنات', en: 'Bread & Pastries' },
  cakes: { ar: 'الكيك والتورت', en: 'Cakes' },
  reservation: { ar: 'حجز طاولة', en: 'Table Reservation' },
  customOrders: { ar: 'طلبات مخصصة', en: 'Custom Orders' },
  aboutUs: { ar: 'عن مخبزنا', en: 'About Us' },
  delivery: { ar: 'خدمة التوصيل', en: 'Delivery' },
  contactUs: { ar: 'اتصل بنا', en: 'Contact Us' },
  designSystem: { ar: 'نظام التصميم', en: 'Design System' },
  adminDashboard: { ar: 'لوحة التحكم', en: 'Admin Dashboard' },
  login: { ar: 'تسجيل الدخول', en: 'Login' },
  register: { ar: 'إنشاء حساب', en: 'Register' },
  logout: { ar: 'تسجيل الخروج', en: 'Logout' },
  cart: { ar: 'عربة التسوق', en: 'Shopping Cart' },

  // General Buttons & Actions
  addToCart: { ar: 'أضف للسلة', en: 'Add to Cart' },
  buyNow: { ar: 'اشترِ الآن', en: 'Buy Now' },
  reserveTable: { ar: 'احجز طاولتك الآن', en: 'Book a Table' },
  customOrderBtn: { ar: 'صمم كعكتك الآن', en: 'Design Your Cake' },
  submit: { ar: 'إرسال', en: 'Submit' },
  cancel: { ar: 'إلغاء', en: 'Cancel' },
  save: { ar: 'حفظ', en: 'Save' },
  currency: { ar: 'ج.م', en: 'EGP' },
  loading: { ar: 'جاري التحميل...', en: 'Loading...' },
  noItems: { ar: 'لا توجد عناصر', en: 'No items available' },
  success: { ar: 'تم بنجاح!', en: 'Success!' },

  // Hero Section
  heroTitle: { ar: 'عراقة الخبز المصري بلمسة فرنسية ساحرة', en: 'Cairo’s Finest Artisanal Pastries' },
  heroSubtitle: { ar: 'نقدم لكم مخبوزات طازجة يومياً، تورتات مخصصة لجميع مناسباتكم السعيدة، وحلويات مميزة تُصنع بكل حب في قلب القاهرة.', en: 'Freshly baked daily, custom cakes for your celebrations, and premium pastries crafted with love in the heart of Cairo.' },
  exploreMenu: { ar: 'استكشف القائمة', en: 'Explore Menu' },
  bookNow: { ar: 'حجز طاولة', en: 'Book a Table' },

  // Home Features
  feature1Title: { ar: 'مكونات طبيعية 100%', en: '100% Natural Ingredients' },
  feature1Desc: { ar: 'نستخدم أفضل أنواع الزبدة الفرنسية الفاخرة والدقيق البلدي الفاخر لضمان أعلى جودة.', en: 'We use the finest French butter and premium local Egyptian flour to ensure superb taste.' },
  feature2Title: { ar: 'خبز طازج يومياً', en: 'Baked Fresh Daily' },
  feature2Desc: { ar: 'تُخبز منتجاتنا في الساعات الأولى من كل صباح لتصلكم دافئة ومقرمشة.', en: 'Our ovens run through the night to serve you hot, flaky pastries every morning.' },
  feature3Title: { ar: 'توصيل سريع في القاهرة', en: 'Cairo Local Delivery' },
  feature3Desc: { ar: 'نضمن لك وصول طلبك دافئاً وبحالة ممتازة حتى باب بيتك.', en: 'We deliver your favorite items fresh and intact directly to your doorstep in Cairo.' },

  // Menu Screen
  all: { ar: 'الكل', en: 'All' },
  drinks: { ar: 'المشروبات', en: 'Drinks' },
  cookies_cat: { ar: 'الكوكيز والبسكويت', en: 'Cookies & Biscuits' },
  menuTitle: { ar: 'قائمتنا اللذيذة', en: 'Our Delicious Menu' },
  menuSubtitle: { ar: 'تصفح تشكيلتنا الواسعة من المخبوزات والحلويات المصنوعة يدوياً.', en: 'Browse our wide range of handcrafted artisan pastries, breads, cakes, and drinks.' },
  popularBadge: { ar: 'الأكثر طلباً', en: 'Best Seller' },
  outOfStock: { ar: 'نفذت الكمية', en: 'Out of Stock' },

  // Table Reservation Screen
  reservationTitle: { ar: 'حجز طاولة في مخبزنا', en: 'Book a Cozy Table' },
  reservationSubtitle: { ar: 'استمتع بأشهى المخبوزات والقهوة الطازجة في فرعنا المميز بالقاهرة بمصر الجديدة. احجز طاولتك الآن.', en: 'Enjoy fresh pastries and specialty coffee at our flagship branch in Heliopolis, Cairo. Book your spot.' },
  fullName: { ar: 'الاسم بالكامل', en: 'Full Name' },
  phoneNumber: { ar: 'رقم الهاتف (مصر)', en: 'Phone Number (Egypt)' },
  date: { ar: 'التاريخ', en: 'Date' },
  time: { ar: 'الوقت', en: 'Time' },
  guests: { ar: 'عدد الأفراد', en: 'Number of Guests' },
  specialNotes: { ar: 'ملاحظات خاصة', en: 'Special Notes / Requests' },
  reserveSuccess: { ar: 'تم تقديم طلب الحجز بنجاح! سنتصل بك للتأكيد في أقرب وقت.', en: 'Reservation requested successfully! We will contact you shortly to confirm.' },

  // Custom Orders Screen
  customTitle: { ar: 'تصميم التورتات والحلويات الخاصة', en: 'Custom Order Cake Studio' },
  customSubtitle: { ar: 'هل لديك مناسبة خاصة؟ صمم تورتة أحلامك بالتفاصيل التي تريدها، وسيقوم خبراء التزيين لدينا بصناعتها من أجلك.', en: 'Have a special celebration? Custom-design your dream cake and our master pastry chefs will bring it to life.' },
  cakeType: { ar: 'نوع المناسبة / التورتة', en: 'Occasion / Cake Type' },
  birthday: { ar: 'عيد ميلاد', en: 'Birthday' },
  wedding: { ar: 'زفاف', en: 'Wedding' },
  graduation: { ar: 'تخرج', en: 'Graduation' },
  babyShower: { ar: 'سبوع / مولود جديد', en: 'Baby Shower' },
  other: { ar: 'أخرى / تصميم خاص', en: 'Other / Custom' },
  cakeSize: { ar: 'الحجم والطبقات', en: 'Size & Tiers' },
  oneTier: { ar: 'طبقة واحدة (تكفي 10-12 فرد)', en: '1 Tier (Serves 10-12)' },
  twoTiers: { ar: 'طبقتين (تكفي 20-25 فرد)', en: '2 Tiers (Serves 20-25)' },
  threeTiers: { ar: '3 طبقات فأكثر (للمناسبات الكبيرة)', en: '3+ Tiers (Large Events)' },
  cakeFlavor: { ar: 'النكهة الأساسية', en: 'Cake Flavor' },
  chocFudge: { ar: 'شوكولاتة فادج غنية', en: 'Rich Chocolate Fudge' },
  vanillaBerry: { ar: 'فانيليا كلاسيكية بالتوت', en: 'Classic Vanilla Berry' },
  redVelvetCheese: { ar: 'ريد فيلفيت بكريمة الجبن', en: 'Red Velvet Cream Cheese' },
  lotusCaramel: { ar: 'لوتس كراميل دافئ', en: 'Lotus Caramel' },
  textOnCakePlace: { ar: 'الكتابة المطلوبة على التورتة (مثال: عيد ميلاد سعيد أحمد)', en: 'Text on cake (e.g., Happy Birthday Ahmed)' },
  deliveryDate: { ar: 'تاريخ الاستلام المطلوب', en: 'Required Delivery Date' },
  cakeDescription: { ar: 'اكتب وصفاً تفصيلياً للتصميم والألوان وأي تفاصيل أخرى تريدها', en: 'Provide detailed design descriptions, colors, themes, or custom additions.' },
  customSuccess: { ar: 'تم استلام طلب التورتة المخصصة! سيقوم فريقنا بمراجعته والتواصل معك لتحديد السعر النهائي.', en: 'Custom cake request received! Our designers will review it and call you with an estimated quote.' },

  // About Us Screen
  aboutTitle: { ar: 'قصة سويت بيكري بالقاهرة', en: 'The Story of Sweet Bakery Cairo' },
  aboutText1: { ar: 'تأسس مخبز سويت الفاخر في قلب القاهرة عام 2018، ليكون منارة لتقديم المعجنات والمخبوزات الفرنسية الكلاسيكية بلمسة وروح شرقية مصرية أصيلة. بدأنا بمحل صغير في مصر الجديدة، واليوم نفخر بخدمة الآلاف من عشاق المخبوزات والحلويات الفاخرة.', en: 'Established in the heart of Cairo in 2018, Sweet Bakery was born from a passion for fusing French baking techniques with warm, beloved Egyptian hospitality. What started as a cozy shop in Heliopolis has blossomed into Cairo’s premier bakery destination.' },
  aboutText2: { ar: 'شغفنا هو الكمال. نستخدم زبدة طبيعية فاخرة مستوردة خصيصاً، ودقيق بلدي منتقى بعناية، ولا نستخدم أي مواد حافظة أو نكهات صناعية. كل قطعة تخرج من فرننا هي تحفة فنية تُصنع يدوياً بالكامل.', en: 'Our passion is simple: perfection. We import the finest natural butter, select premium local flour, and reject any artificial preservatives. Every pastry sliding out of our ovens is a handcrafted masterpiece made with dedication.' },
  ourValues: { ar: 'قيمنا الأساسية', en: 'Our Core Values' },
  qualityVal: { ar: 'الجودة المطلقة', en: 'Absolute Quality' },
  qualityValDesc: { ar: 'لا نساوم أبداً على المكونات الطبيعية والأساليب التقليدية.', en: 'No shortcuts. Only natural butter, fresh local produce, and artisan craftsmanship.' },
  innovationVal: { ar: 'الابتكار والدمج', en: 'Creative Fusion' },
  innovationValDesc: { ar: 'ندمج النكهات المصرية مثل الفستق والبلح مع التقنيات الفرنسية.', en: 'Blending Egyptian ingredients like dates and pistachios with modern French patisserie.' },

  // Delivery Screen
  deliveryTitle: { ar: 'خدمات التوصيل والطلب أونلاين', en: 'Online Delivery System' },
  deliverySubtitle: { ar: 'نقوم بالتوصيل إلى جميع مناطق القاهرة والجيزة لضمان وصول مخبوزاتك طازجة وساخنة.', en: 'We deliver straight to your doorstep across all Cairo and Giza districts, ensuring maximum freshness.' },
  deliveryAreas: { ar: 'مناطق التوصيل ومواعيدها', en: 'Delivery Zones & Schedules' },
  cairoZones: { ar: 'مصر الجديدة، التجمع الخامس، المعادي، وسط البلد (توصيل خلال ساعة)', en: 'Heliopolis, Fifth Settlement, Maadi, Downtown Cairo (1 hour delivery)' },
  gizaZones: { ar: 'الدقي، المهندسين، الشيخ زايد، أكتوبر (توصيل خلال ساعة ونصف)', en: 'Dokki, Mohandessin, Sheikh Zayed, October City (1.5 hours delivery)' },
  paymentMethods: { ar: 'طرق الدفع المدعومة بمصر', en: 'Supported Egyptian Payment Methods' },
  paymentCod: { ar: 'الدفع نقداً عند الاستلام (COD)', en: 'Cash on Delivery (COD)' },
  paymentCard: { ar: 'الفيزا / كارت الائتمان', en: 'Visa / Mastercard Online' },
  paymentVodafone: { ar: 'فودافون كاش (Vodafone Cash)', en: 'Vodafone Cash Wallet Transfer' },
  paymentInstapay: { ar: 'إنستاباي (InstaPay)', en: 'InstaPay Direct Bank Transfer' },
  instapayDetails: { ar: 'يرجى تحويل المبلغ للحساب: sweetbakery@instapay أو رقم الهاتف 01001234567 وإدخال المعاملة.', en: 'Please transfer to handle: sweetbakery@instapay or phone 01001234567 and paste txn reference.' },
  vodafoneDetails: { ar: 'يرجى تحويل المبلغ لرقم محفظة فودافون كاش: 01012345678 وإرفاق تفاصيل المعاملة.', en: 'Please transfer to Vodafone Cash wallet: 01012345678 and paste transaction ID.' },

  // Contact Us Screen
  contactTitle: { ar: 'تواصل معنا في القاهرة', en: 'Get in Touch with Us' },
  contactSubtitle: { ar: 'يسعدنا دائماً سماع آرائكم واستفساراتكم. تفضلوا بزيارتنا أو تواصلوا معنا مباشرة.', en: 'We would love to hear from you. Visit our Cairo shop or reach out online.' },
  addressLabel: { ar: 'العنوان', en: 'Address' },
  addressVal: { ar: 'شارع الثورة، مصر الجديدة، القاهرة، جمهورية مصر العربية', en: 'Al-Thawra St, Heliopolis, Cairo, Egypt' },
  phoneLabel: { ar: 'رقم الهاتف', en: 'Phone' },
  phoneVal: { ar: '0226900123 / 01001234567', en: '+20 2 26900123 / +20 100 1234567' },
  emailLabel: { ar: 'البريد الإلكتروني', en: 'Email' },
  emailVal: { ar: 'info@sweetbakery.com', en: 'info@sweetbakery.com' },
  msgLabel: { ar: 'الرسالة', en: 'Your Message' },
  msgSuccess: { ar: 'تم إرسال رسالتك بنجاح! شكراً لتواصلك معنا.', en: 'Message sent successfully! Thank you for reaching out.' },

  // Cart / Checkout Screen
  cartTitlePage: { ar: 'سلة المشتريات الخاصة بك', en: 'Your Shopping Cart' },
  itemsCount: { ar: 'عدد العناصر', en: 'Items Count' },
  checkoutTitle: { ar: 'تفاصيل الشحن والدفع', en: 'Shipping & Payment Details' },
  shippingAddress: { ar: 'عنوان الشحن بالكامل (القاهرة/الجيزة)', en: 'Detailed Delivery Address (Cairo/Giza)' },
  paymentMethodLabel: { ar: 'طريقة الدفع المفضل لديك', en: 'Preferred Payment Method' },
  checkoutBtn: { ar: 'تأكيد وإرسال الطلب', en: 'Confirm & Place Order' },
  orderSuccessMsg: { ar: 'تم تسجيل طلبك بنجاح! رقم الطلب الخاص بك هو: ', en: 'Order placed successfully! Your order ID is: ' },
  orderTotal: { ar: 'الإجمالي الكلي للطلب:', en: 'Order Grand Total:' },
  emptyCart: { ar: 'عربة التسوق فارغة تماماً. اذهب للقائمة وأضف بعض المنتجات اللذيذة!', en: 'Your cart is currently empty. Browse our menu to add some delicious items!' },

  // Auth Forms
  emailPlace: { ar: 'البريد الإلكتروني', en: 'Email Address' },
  passPlace: { ar: 'كلمة المرور', en: 'Password' },
  namePlace: { ar: 'الاسم بالكامل', en: 'Full Name' },
  loginSuccess: { ar: 'تم تسجيل الدخول بنجاح!', en: 'Logged in successfully!' },
  registerSuccess: { ar: 'تم إنشاء الحساب بنجاح!', en: 'Account created successfully!' },
  notRegistered: { ar: 'ليس لديك حساب؟ سجل الآن', en: 'Don\'t have an account? Register now' },
  alreadyRegistered: { ar: 'لديك حساب بالفعل؟ سجل دخولك', en: 'Already have an account? Login here' },
  adminNotice: { ar: 'حساب المدير الافتراضي: admin@sweetbakery.com وباسورد: admin123', en: 'Default Admin: admin@sweetbakery.com and password: admin123' },

  // Admin Dashboard
  adminOverview: { ar: 'نظرة عامة على الإدارة', en: 'Admin Overview Panel' },
  revenueStats: { ar: 'إجمالي المبيعات والطلب', en: 'Total Revenue' },
  activeOrders: { ar: 'الطلبات النشطة أونلاين', en: 'Active Deliveries' },
  activeReservations: { ar: 'الحجوزات المعلقة', en: 'Pending Table Bookings' },
  activeCustom: { ar: 'طلبات التورت المخصصة', en: 'Custom Cake Requests' },
  statusPending: { ar: 'معلق', en: 'Pending' },
  statusPreparing: { ar: 'جاري التحضير', en: 'Preparing' },
  statusDelivering: { ar: 'جاري التوصيل', en: 'Out for Delivery' },
  statusDelivered: { ar: 'تم التوصيل', en: 'Delivered' },
  statusCancelled: { ar: 'ملغي', en: 'Cancelled' },
  statusConfirmed: { ar: 'مؤكد', en: 'Confirmed' },
  statusReviewed: { ar: 'تمت المراجعة', en: 'Reviewed' },
  statusApproved: { ar: 'تمت الموافقة', en: 'Approved' },
  statusCompleted: { ar: 'اكتمل', en: 'Completed' },
  statusRejected: { ar: 'مرفوض', en: 'Rejected' },
  setPrice: { ar: 'تحديد السعر', en: 'Set Quote Price' },
  saveStatus: { ar: 'تحديث الحالة', en: 'Update Status' },
  addMenuItem: { ar: 'إضافة صنف جديد للقائمة', en: 'Add New Menu Item' },
  itemNameAr: { ar: 'الاسم بالعربية', en: 'Name in Arabic' },
  itemNameEn: { ar: 'الاسم بالإنجليزية', en: 'Name in English' },
  itemDescAr: { ar: 'الوصف بالعربية', en: 'Description in Arabic' },
  itemDescEn: { ar: 'الوصف بالإنجليزية', en: 'Description in English' },
  itemPrice: { ar: 'السعر بالجنيه المصري', en: 'Price in EGP' },
  itemImage: { ar: 'رابط الصورة (URL)', en: 'Image URL' },
  itemCategory: { ar: 'القسم الرئيسي', en: 'Main Category' }
};
