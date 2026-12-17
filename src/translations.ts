import type { Lang } from './config';

export interface SiteCopy {
  metaTitle: string;
  skip: string;
  brandName: string;
  navPreview: string;
  navFeatures: string;
  navSecurity: string;
  navMigration: string;
  navPricing: string;
  navFaq: string;
  ctaHeader: string;
  heroEyebrow: string;
  heroTitle: string;
  heroLeadBrand: string;
  heroLeadRest: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  facts: Array<{ title: string; desc: string }>;
  appTitle: string;
  tabs: { pos: string; stock: string; zreport: string; invoice: string };
  posMock: {
    custLabel: string;
    custVal: string;
    itemLabel: string;
    payLabel: string;
    payVal: string;
    colItem: string;
    colQty: string;
    colPrice: string;
    colTotal: string;
    line2: string;
    line3: string;
    btnSave: string;
    grandLabel: string;
    cur: string;
  };
  stockMock: {
    banner: string;
    colItem: string;
    colBuy: string;
    colSell: string;
    colStock: string;
    note: string;
    btnSettle: string;
  };
  zMock: {
    gross: string;
    cash: string;
    exp: string;
    drawer: string;
    note: string;
    btnPrint: string;
  };
  invMock: {
    title: string;
    shopName: string;
    qrNote: string;
  };
  whyTag: string;
  whyTitle: string;
  whyLead: string;
  bento: Array<{ kicker: string; title: string; desc: string; wide?: boolean }>;
  featTag: string;
  featTitle: string;
  features: Array<{ icon: string; title: string; desc: string }>;
  secTag: string;
  secTitle: string;
  secLead: string;
  secItems: string[];
  auditTitle: string;
  audits: Array<{ badge: string; tone: 'green' | 'amber' | 'teal' | 'slate'; title: string; sub: string; time: string }>;
  migTag: string;
  migTitle: string;
  migLead: string;
  migSteps: Array<{ num: string; title: string; desc: string }>;
  priceTag: string;
  priceTitle: string;
  priceLead: string;
  plans: {
    annual: { name: string; sub: string; unit: string; cta: string; items: string[] };
    lifetime: { badge: string; name: string; sub: string; unit: string; cta: string; items: string[] };
    enterprise: { name: string; sub: string; price: string; note: string; cta: string; items: string[] };
  };
  faqTag: string;
  faqTitle: string;
  faqs: Array<{ q: string; a: string }>;
  finalTitle: string;
  finalLead: string;
  finalBtn: string;
  footerTag: string;
  footerWa: string;
  footerCopy: string;
}

export const TRANSLATIONS: Record<Lang, SiteCopy> = {
  ar: {
    metaTitle: 'وصلة (WASLA) — نظام الحسابات والمبيعات والمخازن للشركات والمحلات',
    skip: 'تخطي إلى المحتوى',
    brandName: 'وصلة',
    navPreview: 'جولة في النظام',
    navFeatures: 'المميزات',
    navSecurity: 'الحماية والصلاحيات',
    navMigration: 'استيراد البيانات',
    navPricing: 'الباقات والأسعار',
    navFaq: 'الأسئلة الشائعة',
    ctaHeader: 'اطلب تجربة عبر واتساب',
    heroEyebrow: 'نظام سطح مكتب لـ Windows • يعمل 100% بدون إنترنت',
    heroTitle: 'نظام مبيعات ومخازن ومحاسبة يضبط حسابات محلك بدقة القرش.',
    heroLeadBrand: 'وصلة (WASLA)',
    heroLeadRest:
      ' يجمع الكاشير السريع، جرد المخزون بنظام FIFO، تسوية البضاعة المؤجلة، كشوفات العملاء، وتصدير الفواتير بصيغ PDF و Excel وصورة وإيصال حراري 80mm — بترخيص ثابت ومباشر بدون اشتراكات سحابية معقدة.',
    heroCtaPrimary: 'اطلب النسخة الآن عبر واتساب',
    heroCtaSecondary: 'شاهد شاشات النظام',
    facts: [
      { title: '100% أوفلاين', desc: 'قاعدة SQLite ذرية لا تتعطل بانقطاع النت أو الكهرباء' },
      { title: '4 صيغ تصدير', desc: 'PDF و PNG و Excel باللوجو وإيصال 80mm مع QR' },
      { title: '6 عملات خليجية وعربية', desc: 'ر.ع • ر.س • د.إ • ج.م • د.ك • USD' },
    ],
    appTitle: 'وصلة (WASLA) — نظام الحسابات والمبيعات',
    tabs: {
      pos: 'المبيعات والفواتير',
      stock: 'المخزن و FIFO',
      zreport: 'تقفيل الوردية',
      invoice: 'الفاتورة A4',
    },
    posMock: {
      custLabel: 'اسم العميل (بحث فوري)',
      custVal: 'أ / محمد المنصوري',
      itemLabel: 'اختر الصنف',
      payLabel: 'طريقة الدفع',
      payVal: 'نقدي',
      colItem: 'البيان / الصنف',
      colQty: 'الكمية',
      colPrice: 'السعر',
      colTotal: 'الإجمالي',
      line2: 'هارد SSD 512GB NVMe (ترقية)',
      line3: 'حقيبة لابتوب + ماوس لاسلكي',
      btnSave: 'حفظ الفاتورة',
      grandLabel: 'صافي الفاتورة',
      cur: 'ر.ع',
    },
    stockMock: {
      banner: 'يوجد 1 بيعة بضاعة مؤجلة بانتظار إدخال الاستوك — بضغطة واحدة تُخصم التكلفة وتُعدّل الأرباح تلقائياً.',
      colItem: 'الصنف',
      colBuy: 'التكلفة (FIFO)',
      colSell: 'سعر البيع',
      colStock: 'المتوفر',
      note: 'الأولوية للدفعات الأقدم (FIFO) — حماية ضد تعديل الرصيد العشوائي',
      btnSettle: 'تسوية فورية',
    },
    zMock: {
      gross: 'إجمالي المبيعات والصيانة',
      cash: 'المبيعات النقدية',
      exp: 'المصروفات والمرتجعات',
      drawer: 'النقدية المفترضة بالدرج',
      note: 'تقفيل يومي شامل المبيعات + تحصيل العملاء + الصيانة المسلمة',
      btnPrint: 'طباعة Z-Report',
    },
    invMock: {
      title: 'فاتورة بيع — SALES INVOICE',
      shopName: 'هوية وشعار متجرك',
      qrNote: 'رمز QR ضريبي بترميز TLV Base64',
    },
    whyTag: 'مصمم لسوق العمل الحقيقي',
    whyTitle: 'حلول عملية للمشاكل المحاسبية اليومية',
    whyLead: 'بنينا وصلة من واقع العمل اليومي داخل المحلات والشركات التجارية — كل ميزة فيه تعالج مشكلة محاسبية حقيقية.',
    bento: [
      {
        kicker: 'ميزة حصرية للمحلات',
        title: 'بع بضاعتك حتى لو لم تدخل الاستوك بعد — والتكلفة تُسوّى تلقائياً',
        desc: 'وصلتك شحنة جديدة وبعت جهازاً قبل إدخال فاتورة الشراء؟ سجّل البيعة فوراً، وبمجرد إدخال البضاعة أو الضغط على "تسوية التكلفة"، يخصم النظام التكلفة الحقيقية من الفاتورة ويضبط صافي ربحك بدقة بدون تضخيم وهمي للأرباح.',
        wide: true,
      },
      {
        kicker: 'محاسبة مخزون FIFO',
        title: 'تتبع دقيق لتكلفة كل دفعة شراء',
        desc: 'عند شراء نفس الصنف بسعرين مختلفين، يخصم وصلة من الدفعة الأقدم أولاً ويحسب ربح كل فاتورة على تكلفتها الحقيقية.',
      },
      {
        kicker: 'فواتير احترافية بـ 4 صيغ',
        title: 'PDF و PNG و Excel باللوجو وإيصال 80mm',
        desc: 'تطابق كامل بين ملف Excel والـ PDF مع شعار متجرك، التفقيط بالعربي والإنجليزي، ورمز QR متوافق مع متطلبات الفاتورة الضريبية.',
      },
      {
        kicker: 'حسابات مترابطة بالكامل',
        title: 'العملاء، الموردون، الصيانة، والموظفون في منظومة واحدة',
        desc: 'قائمة بحث فورية لاسم العميل في الفاتورة، كشف حساب جاهز للطباعة لكل عميل، متابعة حالات الصيانة وتكلفة قطع الغيار مع تسميع فوري في الخزينة والأرباح، وإدارة رواتب وسلف الموظفين ومسحوبات الشركاء.',
        wide: true,
      },
    ],
    featTag: 'كل شاشات النظام',
    featTitle: 'كل ما يحتاجه نشاطك التجاري في برنامج واحد سريع',
    features: [
      { icon: 'pos', title: 'نقطة بيع سريعة (POS)', desc: 'إدخال كامل بلوحة المفاتيح (Enter)، بحث فوري في الأصناف والعملاء، بيع قطاعي وجملة، تعديل الكمية والسعر وترتيب البنود.' },
      { icon: 'stock', title: 'المخازن والجرد والباركود', desc: 'دفعات FIFO، كارت حركة الصنف، جرد المخزن وتسوية العجز والزيادة، وتوليد وطباعة ملصقات الباركود.' },
      { icon: 'customers', title: 'العملاء وكشوف الحسابات', desc: 'تسجيل تلقائي لكل عميل، متابعة المديونيات والسداد بآلية FIFO، سندات قبض، وكشف حساب تفصيلي قابل للطباعة.' },
      { icon: 'suppliers', title: 'الموردون والمشتريات', desc: 'تسجيل فواتير المشتريات والدفعات والرسوم البنكية ومرتجعات الموردين في معاملات ذرّية مع رصيد محدث لكل مورد.' },
      { icon: 'repairs', title: 'إدارة الصيانة والخدمات', desc: '4 مراحل واضحة لاستلام وتسليم الأجهزة، حساب تكلفة قطع الغيار، وتسميع إيراد الصيانة في الخزينة عند التحصيل فقط.' },
      { icon: 'quotes', title: 'عروض الأسعار والعقود', desc: 'إنشاء عروض أسعار احترافية بشعارك وألوانك، إعادة ترتيب البنود، ومتابعة العقود والأقساط المحصّلة.' },
      { icon: 'reports', title: 'التقارير والأرباح والخزينة', desc: 'قائمة الدخل (الأرباح والخسائر)، تقفيل الوردية اليومي Z-Report، ضريبة القيمة المضافة، الأصول والإهلاك، ودليل الحسابات.' },
      { icon: 'hr', title: 'الموظفون ورأس المال', desc: 'كشوف الرواتب، سلف الموظفين وديون المأذونية بأقساط شهرية، وإدارة حصص ومسحوبات الشركاء.' },
    ],
    secTag: 'حماية أموالك ضد التلاعب',
    secTitle: 'صلاحيات صارمة تحمي صاحب العمل عندما يغيب عن المحل',
    secLead: 'صممنا طبقة رقابة ومحاسبة داخلية وتشفير كلمات مرور PBKDF2-SHA256 تغلق الثغرات الشائعة التي تسبب تسرب الكاش أو التلاعب في البضاعة.',
    secItems: [
      'منع تزوير تاريخ الفواتير والمصروفات (Backdating) إلا بإذن المدير.',
      'منع البيع تحت التكلفة أو منح خصومات غير مصرح بها.',
      'إخفاء أسعار التكلفة والأرباح وحذف الفواتير والمرتجعات عن الكاشير.',
      'حفظ الفاتورة تلقائياً قبل الطباعة أو التصدير لمنع طباعة فواتير غير مسجلة.',
      'سجل رقابة كامل (Audit Log) يوثق كل عملية: من قام بها، ومتى، وبأي قيمة.',
    ],
    auditTitle: 'سجل الرقابة والصلاحيات — Audit Trail',
    audits: [
      { badge: 'بيع', tone: 'green', title: 'حفظ فاتورة #INV-0314', sub: 'المستخدم: cashier1 • النقدية: 154.000 ر.ع', time: '10:42' },
      { badge: 'حماية', tone: 'amber', title: 'رفض خصم أقل من سعر التكلفة', sub: 'المستخدم: cashier1 • الصلاحية مغلقة من المدير', time: '11:15' },
      { badge: 'صيانة', tone: 'teal', title: 'تسليم وتحصيل صيانة #18', sub: 'تسميع تلقائي في حساب 4102 والخزينة: +18.000', time: '14:08' },
      { badge: 'نسخ احتياطي', tone: 'slate', title: 'نسخة احتياطية يومية تلقائية', sub: 'SQLite Integrity Check: OK (100%)', time: '22:00' },
    ],
    migTag: 'انتقال سلس في دقائق',
    migTitle: 'لديك بيانات في برنامج محاسبة سابق أو ملفات Excel؟ انقلها بدون إعادة جرد',
    migLead:
      'معالج الاستيراد الذكي داخل وصلة يقرأ ملفات Excel و CSV مباشرة، يتعرف تلقائياً على أسماء الأعمدة (الأصناف، الباركود، التكلفة، سعر البيع، الكميات، العملاء، والموردين)، ويستوردها دفعة واحدة بأمان بدون تكرار.',
    migSteps: [
      { num: '01', title: 'صدّر بياناتك', desc: 'استخرج الأصناف والعملاء من برنامجك السابق أو جدول الإكسيل بصيغة XLSX أو CSV.' },
      { num: '02', title: 'مطابقة تلقائية', desc: 'يتعرف وصلة على الأعمدة تلقائياً ويمنع تكرار الأصناف المسجلة مسبقاً.' },
      { num: '03', title: 'ابدأ البيع فوراً', desc: 'مثبّت Windows رسمي سريع جاهز للتشغيل خلال دقيقة واحدة.' },
    ],
    priceTag: 'باقات مرنة وواضحة',
    priceTitle: 'اختر الباقة المناسبة لنشاطك التجاري',
    priceLead: 'تفعيل رسمي ومباشر على جهازك بدون رسوم خفية — تواصل معنا عبر واتساب للتجربة والتنصيب الفوري.',
    plans: {
      annual: {
        name: 'الباقة السنوية',
        sub: 'مثالية للمحلات الجديدة والمشاريع الناشئة',
        unit: '/ سنوياً',
        cta: 'اطلب الباقة السنوية عبر واتساب',
        items: [
          'كامل شاشات المبيعات والمخازن FIFO والعملاء والموردين',
          'تصدير PDF و PNG و Excel باللوجو وإيصال 80mm مع QR',
          'حسابات غير محدودة للموظفين مع صلاحيات صارمة',
          'استيراد مجاني لبياناتك من Excel أو برنامجك السابق',
          'تحديثات ودعم فني عبر واتساب طوال السنة',
        ],
      },
      lifetime: {
        badge: 'الأكثر طلباً — امتلك النسخة مدى الحياة',
        name: 'الباقة الدائمة (مدى الحياة)',
        sub: 'ادفع مرة واحدة وامتلك النظام بالكامل بدون تجديد سنوي',
        unit: '/ دفعة واحدة',
        cta: 'احجز الباقة الدائمة عبر واتساب',
        items: [
          'كل مميزات النظام بالكامل بدون أي قيود أو اشتراك شهري',
          'وحدة الصيانة + الموظفين والرواتب + الشركاء والعقود',
          'تخصيص شعار وألوان فاتورتك وعرض السعر بالكامل',
          'نسخ احتياطي تلقائي ودليل استعادة البيانات بعد الفورمات',
          'تثبيت وتدريب عملي عن بُعد + دعم فني مباشر',
        ],
      },
      enterprise: {
        name: 'باقة الشركات والفروع',
        sub: 'لأكثر من جهاز أو تخصيص خاص لنشاطك',
        price: 'عرض خاص',
        note: 'حسب عدد الأجهزة',
        cta: 'تواصل لطلب عرض سعر',
        items: [
          'تراخيص متعددة بخصم خاص للشركات والفروع',
          'إعداد وتهيئة كاملة لقواعد البيانات والأرصدة الافتتاحية',
          'تخصيص حقول وتقارير إضافية حسب طبيعة تجارتك',
          'أولوية قصوى في الدعم الفني والتطوير المستقبلي',
        ],
      },
    },
    faqTag: 'إجابات واضحة',
    faqTitle: 'الأسئلة الشائعة قبل الشراء',
    faqs: [
      {
        q: 'هل يحتاج برنامج وصلة إلى اتصال بالإنترنت للعمل؟',
        a: 'لا إطلاقاً. وصلة يعمل 100% أوفلاين على جهازك بقاعدة بيانات SQLite سريعة ومحلية، مما يضمن سرعة فائقة في الكاشير وحفاظاً كاملاً على خصوصية بياناتك حتى عند انقطاع الإنترنت.',
      },
      {
        q: 'هل يناسب محلي حتى لو لم يكن محل كمبيوتر؟',
        a: 'نعم. من شاشة الإعدادات يمكنك اختيار نوع النشاط والعملة (عماني، سعودي، إماراتي، مصري، كويتي، دولار) وعدد الخانات العشرية، وإخفاء إضافات الكمبيوتر بضغطة زر ليناسب أي نشاط تجاري أو خدمي.',
      },
      {
        q: 'ماذا يحدث لبياناتي لو احتجت أفرمت الجهاز أو أنزل ويندوز جديد؟',
        a: 'النظام يقوم بعمل نسخة احتياطية تلقائية يومياً، كما يمكنك أخذ نسخة احتياطية بضغطة زر في أي وقت واستعادتها في ثوانٍ بعد تثبيت الويندوز دون فقدان فاتورة واحدة.',
      },
      {
        q: 'كيف يتم التثبيت والتفعيل؟',
        a: 'نرسل لك ملف التثبيت الرسمي (Wasla_Setup.exe) الذي يثبت البرنامج في خطوات بسيطة، ثم ترسل لنا كود الجهاز الظاهر على الشاشة لنرسل لك مفتاح التفعيل الخاص بك فوراً عبر واتساب.',
      },
    ],
    finalTitle: 'جاهز تنظم حسابات ومخزون محلك بشكل احترافي؟',
    finalLead: 'تواصل معنا الآن عبر واتساب لطلب عرض مباشر للنظام أو التفعيل الفوري على جهازك.',
    finalBtn: 'تحدث معنا على واتساب الآن',
    footerTag: 'نظام المبيعات والمخازن والمحاسبة للأعمال والشركات',
    footerWa: 'تواصل واتساب',
    footerCopy: '© 2026 WASLA POS & Accounting. جميع الحقوق محفوظة.',
  },
  en: {
    metaTitle: 'WASLA — Desktop POS, FIFO Inventory & Accounting System',
    skip: 'Skip to content',
    brandName: 'WASLA',
    navPreview: 'Product Tour',
    navFeatures: 'Features',
    navSecurity: 'Anti-Fraud',
    navMigration: 'Data Import',
    navPricing: 'Pricing',
    navFaq: 'FAQ',
    ctaHeader: 'Request Demo on WhatsApp',
    heroEyebrow: 'Windows Desktop Software • 100% Offline Ready',
    heroTitle: 'POS, FIFO inventory, and accounting built to track every cent.',
    heroLeadBrand: 'WASLA',
    heroLeadRest:
      ' combines fast keyboard-driven invoicing, true FIFO batch costing, pending stock cost settlement, customer statements, and 4-format invoice export (PDF, PNG, native Excel with logo, and 80mm thermal receipt) — with simple direct licensing.',
    heroCtaPrimary: 'Order Now via WhatsApp',
    heroCtaSecondary: 'Explore App Screens',
    facts: [
      { title: '100% Offline', desc: 'Atomic SQLite database resilient against power or network drops' },
      { title: '4 Export Formats', desc: 'PDF, PNG, branded Excel (.xlsx), and 80mm receipt with QR' },
      { title: '6 Currencies', desc: 'OMR • SAR • AED • EGP • KWD • USD' },
    ],
    appTitle: 'WASLA — POS & Accounting System',
    tabs: {
      pos: 'POS & Invoices',
      stock: 'FIFO Stock',
      zreport: 'Daily Z-Report',
      invoice: 'A4 Invoice',
    },
    posMock: {
      custLabel: 'Customer (Instant Search)',
      custVal: 'Mohammed Al-Mansoori',
      itemLabel: 'Select Item',
      payLabel: 'Payment',
      payVal: 'Cash',
      colItem: 'Description / Item',
      colQty: 'Qty',
      colPrice: 'Price',
      colTotal: 'Total',
      line2: 'SSD 512GB NVMe (Upgrade)',
      line3: 'Laptop Bag + Wireless Mouse',
      btnSave: 'Save Invoice',
      grandLabel: 'Net Total',
      cur: 'OMR',
    },
    stockMock: {
      banner: '1 pending stock sale awaiting cost entry — settle in 1 click to deduct real cost & adjust net profit automatically.',
      colItem: 'Item',
      colBuy: 'Cost (FIFO)',
      colSell: 'Sell Price',
      colStock: 'In Stock',
      note: 'Oldest batch deducted first (FIFO) — protected against manual stock tampering',
      btnSettle: 'Instant Settle',
    },
    zMock: {
      gross: 'Gross Sales & Repairs',
      cash: 'Cash Sales',
      exp: 'Expenses & Returns',
      drawer: 'Expected Cash in Drawer',
      note: 'Daily shift closing covering sales + debt collections + paid repairs',
      btnPrint: 'Print Z-Report',
    },
    invMock: {
      title: 'SALES INVOICE',
      shopName: 'Your Shop Name & Logo',
      qrNote: 'Tax-ready TLV Base64 QR Code',
    },
    whyTag: 'Built for real retail operations',
    whyTitle: 'Practical solutions for daily shop accounting challenges',
    whyLead: 'Every workflow in Wasla was engineered from real day-to-day store operations — zero bloat, accurate numbers.',
    bento: [
      {
        kicker: 'Retail-first workflow',
        title: 'Sell new arrivals before stock entry — settle cost automatically later',
        desc: 'Sold an item from a freshly arrived shipment before entering the purchase bill? Record the sale normally, and once stock arrives or you click Settle Cost, Wasla retroactively deducts the real cost so your profits are never inflated.',
        wide: true,
      },
      {
        kicker: 'True FIFO Costing',
        title: 'Batch-level cost accuracy on every sale',
        desc: 'When the same product is purchased at different prices, Wasla deducts from the oldest batch first and computes exact profit per invoice.',
      },
      {
        kicker: '4 Professional Export Formats',
        title: 'Matching PDF, PNG, native Excel with Logo & 80mm Receipt',
        desc: 'Export pixel-clean A4 invoices with your shop logo, Arabic & English amount-in-words, and Gulf-standard TLV Base64 QR code.',
      },
      {
        kicker: 'Fully Connected Accounting',
        title: 'Customers, Suppliers, Repairs & Payroll in one ledger',
        desc: 'Searchable customer dropdown in POS, printable customer statements, 4-stage repair tracking with spare parts costing that posts to cash only upon collection, plus employee advances and partner withdrawals.',
        wide: true,
      },
    ],
    featTag: 'All Modules Included',
    featTitle: 'Everything your business needs in one fast desktop app',
    features: [
      { icon: 'pos', title: 'Fast Keyboard POS', desc: 'Full Enter-key workflow, instant item & customer search, retail/wholesale tiers, editable qty/price, and line reordering.' },
      { icon: 'stock', title: 'Inventory, FIFO & Barcodes', desc: 'FIFO batches, item movement history, stocktake & variance reconciliation, plus barcode label generation.' },
      { icon: 'customers', title: 'Customers & Statements', desc: 'Auto-registration for named customers, FIFO debt settlement, payment receipts, and printable account statements.' },
      { icon: 'suppliers', title: 'Suppliers & Purchases', desc: 'Atomic purchase bills, bank transfer fees, supplier payments, and stock returns with live supplier balances.' },
      { icon: 'repairs', title: 'Repairs & Service Desk', desc: '4 clear statuses with parts cost tracking, posting to cash & profit only when delivered and collected.' },
      { icon: 'quotes', title: 'Quotations & Contracts', desc: 'Branded A4 quotations with reorderable lines, plus installment contracts linked directly to treasury.' },
      { icon: 'reports', title: 'Reports, P&L & Z-Report', desc: 'Profit & Loss statements, daily cash drawer Z-Report, VAT payable tracking, depreciation, and chart of accounts.' },
      { icon: 'hr', title: 'HR, Advances & Capital', desc: 'Monthly payroll, employee loans/visa installments, and partner capital & profit withdrawals.' },
    ],
    secTag: 'Internal Anti-Fraud Controls',
    secTitle: 'Strict permissions that protect your cash when you are away',
    secLead: 'Built-in financial controls and PBKDF2-SHA256 password hashing close the common loopholes that cause cash leakage or inventory manipulation.',
    secItems: [
      'Blocks backdating invoices or expenses unless explicitly authorized by Admin.',
      'Blocks selling below cost or granting unauthorized discounts.',
      'Hides purchase costs, net profit, deletions, and returns from cashiers.',
      'Auto-saves invoices before printing or exporting so no unrecorded invoice leaves the desk.',
      'Full Audit Log tracking every sensitive action: who did it, when, and for how much.',
    ],
    auditTitle: 'Security & Permissions — Audit Trail',
    audits: [
      { badge: 'Sale', tone: 'green', title: 'Saved Invoice #INV-0314', sub: 'User: cashier1 • Cash: 154.000 OMR', time: '10:42' },
      { badge: 'Blocked', tone: 'amber', title: 'Blocked discount below item cost', sub: 'User: cashier1 • Permission restricted by Admin', time: '11:15' },
      { badge: 'Repair', tone: 'teal', title: 'Delivered & collected Repair #18', sub: 'Auto-posted to Account 4102 & Drawer: +18.000', time: '14:08' },
      { badge: 'Backup', tone: 'slate', title: 'Automatic daily database backup', sub: 'SQLite Integrity Check: OK (100%)', time: '22:00' },
    ],
    migTag: 'Switch in Minutes',
    migTitle: 'Moving from another accounting app or Excel? Import without recounting',
    migLead:
      'Wasla’s built-in import wizard reads XLSX and CSV files directly, auto-maps Arabic & English columns for items, customers, and suppliers, and skips duplicates cleanly.',
    migSteps: [
      { num: '01', title: 'Export Your Data', desc: 'Export items & customers from your previous system or spreadsheet as XLSX or CSV.' },
      { num: '02', title: 'Auto Column Match', desc: 'Wasla maps columns automatically and prevents duplicate entries.' },
      { num: '03', title: 'Start Selling', desc: 'Clean Next-Next Windows installer ready in under a minute.' },
    ],
    priceTag: 'Simple Transparent Pricing',
    priceTitle: 'Choose the license that fits your business',
    priceLead: 'Direct machine activation with zero hidden fees — message us on WhatsApp for a live walkthrough or instant setup.',
    plans: {
      annual: {
        name: 'Annual License',
        sub: 'Ideal for new shops and growing retail stores',
        unit: '/ year',
        cta: 'Order Annual Plan on WhatsApp',
        items: [
          'Full POS, FIFO Inventory, Customers & Suppliers',
          'PDF, PNG, branded Excel & 80mm QR thermal printing',
          'Unlimited staff accounts with granular permissions',
          'Free data migration from Excel or your previous POS',
          'Updates and WhatsApp technical support all year',
        ],
      },
      lifetime: {
        badge: 'Most Popular — Own It Forever',
        name: 'Lifetime License',
        sub: 'Pay once and own Wasla permanently with zero renewals',
        unit: '/ one-time',
        cta: 'Get Lifetime License on WhatsApp',
        items: [
          'All system modules unlocked with zero monthly fees',
          'Repairs Desk + HR Payroll + Capital & Contracts',
          'Full invoice & quotation branding with your logo & colors',
          'Automatic daily backup + Windows reinstall recovery guide',
          'Remote installation, walkthrough & direct support',
        ],
      },
      enterprise: {
        name: 'Multi-Branch & Custom',
        sub: 'For multiple PCs or tailored business workflows',
        price: 'Custom Quote',
        note: 'Based on devices',
        cta: 'Request Custom Quote',
        items: [
          'Multi-device volume discounts for companies & branches',
          'Full onboarding & opening balance setup',
          'Custom invoice layouts or specialized reports on request',
          'Priority technical support & feature updates',
        ],
      },
    },
    faqTag: 'Clear Answers',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'Does Wasla require an internet connection to work?',
        a: 'No. Wasla runs 100% offline on Windows using a fast local SQLite database, keeping your checkout instant and your financial data private even if the internet goes down.',
      },
      {
        q: 'Does it work for shops other than computer stores?',
        a: 'Yes. From Settings you can choose your business type, currency (OMR, SAR, AED, EGP, KWD, USD), decimal places, and toggle off computer-specific extras in one click.',
      },
      {
        q: 'What happens to my data if I format Windows?',
        a: 'Wasla creates automatic daily backups and lets you export a backup file in one click so you can restore every invoice, item, and balance in seconds on a fresh Windows install.',
      },
      {
        q: 'How do installation and activation work?',
        a: 'We send you the official Wasla_Setup.exe installer. Once installed, send us the Machine ID shown on screen and we issue your activation key immediately via WhatsApp.',
      },
    ],
    finalTitle: 'Ready to run your shop’s sales and inventory with total clarity?',
    finalLead: 'Message us on WhatsApp now for a quick live demo or immediate installation.',
    finalBtn: 'Chat with Us on WhatsApp',
    footerTag: 'Desktop POS, Inventory & Accounting for Retail & Businesses',
    footerWa: 'WhatsApp Support',
    footerCopy: '© 2026 WASLA POS & Accounting. All rights reserved.',
  },
};
