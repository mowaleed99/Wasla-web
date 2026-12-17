export type CurrencyCode = 'OMR' | 'SAR' | 'AED' | 'EGP' | 'USD';
export type Lang = 'ar' | 'en';
export type PlanKey = 'demo' | 'annual' | 'lifetime' | 'enterprise';

export interface CurrencyPricing {
  symbolAr: string;
  symbolEn: string;
  annual: string;
  lifetime: string;
}

/**
 * إعدادات التواصل والأسعار — عدّل رقم الواتساب أو الأسعار من هنا مباشرة
 */
export const WASLA_CONFIG = {
  // رقم الواتساب بالصيغة الدولية بدون + أو مسافات
  whatsappNumber: '201507953119',

  prices: {
    OMR: { symbolAr: 'ر.ع', symbolEn: 'OMR', annual: '65', lifetime: '145' },
    SAR: { symbolAr: 'ر.س', symbolEn: 'SAR', annual: '650', lifetime: '1,450' },
    AED: { symbolAr: 'د.إ', symbolEn: 'AED', annual: '620', lifetime: '1,380' },
    EGP: { symbolAr: 'ج.م', symbolEn: 'EGP', annual: '6,500', lifetime: '14,500' },
    USD: { symbolAr: '$', symbolEn: 'USD', annual: '170', lifetime: '375' },
  } satisfies Record<CurrencyCode, CurrencyPricing>,
};

export function buildWhatsAppUrl(plan: PlanKey, lang: Lang, currency: CurrencyCode): string {
  const messages: Record<Lang, Record<PlanKey, string>> = {
    ar: {
      demo: 'السلام عليكم، أرغب في تجربة والتعرف على برنامج وصلة (WASLA POS) للحسابات والمبيعات.',
      annual: `السلام عليكم، أرغب في الاشتراك في الباقة السنوية لبرنامج وصلة (WASLA POS) بعملة ${currency}.`,
      lifetime: `السلام عليكم، أرغب في حجز الباقة الدائمة (مدى الحياة) لبرنامج وصلة (WASLA POS) بعملة ${currency}.`,
      enterprise: 'السلام عليكم، أرغب في عرض سعر لباقة الشركات والفروع لبرنامج وصلة (WASLA POS).',
    },
    en: {
      demo: 'Hello, I would like to request a demo of WASLA POS & Accounting.',
      annual: `Hello, I would like to order the WASLA POS Annual License (${currency}).`,
      lifetime: `Hello, I would like to order the WASLA POS Lifetime License (${currency}).`,
      enterprise: 'Hello, I would like a custom quote for WASLA POS Multi-Branch / Enterprise.',
    },
  };

  return `https://api.whatsapp.com/send?phone=${WASLA_CONFIG.whatsappNumber}&text=${encodeURIComponent(messages[lang][plan])}`;
}
