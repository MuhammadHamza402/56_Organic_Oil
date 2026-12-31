export type Language = 'en' | 'ur'

export const uiTranslations: Record<Language, Record<string, string>> = {
  en: {
    home: 'Home', products: 'Products', why: 'Why Organic', stories: 'Stories', contact: 'Contact',
    announcement: 'Free delivery on orders above Rs. 3,000 • Cash on delivery available', deliveryPakistan: 'Delivery All Pakistan',
    coldPressed: 'Cold-pressed • Chemical-free', heroTitle: 'Natural Hair Oils', heroAccent: 'Straight from Nature',
    heroText: 'Coconut, almond and black seed oils pressed slowly in small batches for natural hair care.',
    shopHair: 'SHOP HAIR OILS', whyOrganic: 'WHY ORGANIC?', natural: '100% Natural', noPreservatives: 'No Preservatives', freeDelivery: 'Free Delivery over Rs. 5,000',
    trustNatural: '100% Natural', trustNaturalText: 'Pure, no additives', cod: 'Cash on Delivery', codText: 'Easy and safe', fastDelivery: 'Fast Delivery', fastDeliveryText: 'All over Pakistan', labChecked: 'Lab Checked', labCheckedText: 'Every batch tested',
    collection: 'Hair oil collection', collectionTitle: 'Four Natural Hair Care Products', collectionText: 'Simple, natural oils for scalp massage, hair nourishment and daily care.',
    from: 'From', add: 'Add', toCart: 'to cart', save: 'SAVE',
    whyEyebrow: 'Why 56 Organic', whyTitle: 'Natural care starts with a gentle process.', whyText: 'We press our oils at low temperature, filter them naturally and bottle them fresh. No bleaching, deodorising or chemical solvents.',
    slowPressed: 'Slow-pressed.', neverRefined: 'Never refined.', smallBatch: 'Cold-pressed in small batches', noAdditives: 'No preservatives', naturalCare: 'Natural hair care', freshPack: 'Fresh, food-grade packaging',
    storiesEyebrow: 'Customer stories', storiesTitle: 'Loved Across Pakistan', storiesText: 'Prototype customer stories from Karachi, Hyderabad, Lahore, Multan and Islamabad.',
    contactEyebrow: 'Contact', contactPageTitle: 'Contact Us', contactTitle: 'Questions about hair oil or an order?', contactText: 'Questions about a hair oil or an order? Send us a message.', mobile: 'Mobile', whatsapp: 'WhatsApp', chatWhatsApp: 'CHAT ON WHATSAPP',
    name: 'Name', phone: 'Phone', email: 'Email', message: 'Message', send: 'Send Message', thankYou: 'Thank you! Prototype form submitted.',
    footer: '© 2027 56 Organic Oil • ', menu: 'Menu',
  },
  ur: {
    home: 'ہوم', products: 'پروڈکٹس', why: 'کیوں آرگینک', stories: 'کستمر stories', contact: 'رابطہ',
    announcement: 'Rs. 3,000 سے زیادہ کے آرڈر پر مفت ڈیلیوری • کیش آن ڈیلیوری دستیاب', deliveryPakistan: 'پاکستان بھر ڈیلیوری',
    coldPressed: 'کولڈ پریسڈ • کیمیکل فری', heroTitle: 'قدرتی ہیئر آئلز', heroAccent: 'قدرت سے سیدھا',
    heroText: 'ناریل، بادام اور کلونجی کا تیل کم درجہ حرارت پر آہستہ پریس کیا گیا ہے۔',
    shopHair: 'ہیئر آئلز خریدیں', whyOrganic: 'کیوں آرگینک؟', natural: '100% قدرتی', noPreservatives: 'کوئی پریزرویٹیو نہیں', freeDelivery: 'Rs. 5,000 سے زیادہ مفت ڈیلیوری',
    trustNatural: '100% قدرتی', trustNaturalText: 'خالص، کوئی اضافی مواد نہیں', cod: 'کیش آن ڈیلیوری', codText: 'آسان اور محفوظ', fastDelivery: 'تیز ڈیلیوری', fastDeliveryText: 'پاکستان بھر میں', labChecked: 'لیب چیکڈ', labCheckedText: 'ہر بیچ ٹیسٹ شدہ',
    collection: 'ہیئر آئل کلیکشن', collectionTitle: 'چار قدرتی ہیئر کیئر پروڈکٹس', collectionText: 'اسکیل ماساج، بالوں کی غذائیت اور روزانہ کیئر کے لیے قدرتی تیل۔',
    from: 'شروع', add: 'کارٹ میں شامل کریں', toCart: '', save: 'بچت',
    whyEyebrow: 'کیوں 56 آرگینک', whyTitle: 'قدرتی کیئر ایک نرم عمل سے شروع ہوتی ہے۔', whyText: 'ہم اپنے تیل کم درجہ حرارت پر پریس کرتے ہیں، قدرتی طور پر فلٹر کرتے ہیں اور تازہ بوتل کرتے ہیں۔',
    slowPressed: 'آہستہ پریسڈ۔', neverRefined: 'کبھی ریفائن نہیں۔', smallBatch: 'چھوٹے بیچ میں کولڈ پریسڈ', noAdditives: 'کوئی پریزرویٹیو نہیں', naturalCare: 'قدرتی ہیئر کیئر', freshPack: 'تازہ، فوڈ گریڈ پیکجنگ',
    storiesEyebrow: 'کستمر stories', storiesTitle: 'پاکستان بھر میں پسند کیا گیا', storiesText: 'کراچی، حیدرآباد، لاہور، ملتان اور اسلام آباد کی prototype customer stories۔',
    contactEyebrow: 'رابطہ', contactPageTitle: 'ہم سے رابطہ کریں', contactTitle: 'ہیئر آئل یا آرڈر کے بارے میں سوال؟', contactText: 'ہیئر آئل یا آرڈر کے بارے میں سوال؟ ہمیں پیغام بھیجیں۔', mobile: 'موبائل', whatsapp: 'واٹس ایپ', chatWhatsApp: 'واٹس ایپ پر چیٹ کریں',
    name: 'نام', phone: 'فون', email: 'ای میل', message: 'پیغام', send: 'پیغام بھیجیں', thankYou: 'شکریہ! Prototype فارم جمع ہو گیا۔',
    footer: '© 2026 56 Organic Oil • Single-page visual prototype', menu: 'مینو',
  },
}

export const productTranslations: Record<Language, Record<string, { name: string; short: string }>> = {
  en: {},
  ur: {
    'extra-virgin-coconut-oil': { name: 'ایکسٹرا ورجن ناریل کا تیل', short: 'قدرتی بالوں اور اسکیل کیئر کے لیے نرم ناریل کا تیل۔' },
    'sweet-almond-oil': { name: 'میٹھا بادام کا تیل', short: 'بالوں اور روزانہ کیئر کے لیے ہلکا، نرم تیل۔' },
    'cold-pressed-black-seed-hair-oil': { name: 'کولڈ پریسڈ کلونجی ہیئر آئل', short: 'اسکیل ماساج کے لیے روایتی کلونجی کا تیل۔' },
    'wellness-duo-gift-set': { name: 'اسکن اینڈ ہیئر ڈیو سیٹ', short: 'بادام اور ناریل کا تیل، gift-ready سیٹ۔' },
  },
}

export const storyTranslations: Record<Language, Record<string, string>> = {
  en: {},
  ur: {
    'Mahnoor H.': 'ناریل کا تیل میری ہفتہ وار ہیئر ماسک بن گیا ہے۔ بال نرم اور چمکدار محسوس ہوتے ہیں۔',
    'Sana M.': 'بادام کا تیل ہلکا ہے اور جلد جذب ہو جاتا ہے۔ چپچپاہٹ نہیں ہوتی۔',
    'Hamza R.': 'کلونجی کا تیل خالص محسوس ہوتا ہے۔ ہفتے میں دو بار اسکیل ماساج کرتا ہوں۔',
    'Hira S.': 'ڈیو سیٹ آسان ہے۔ دونوں تیل میری روزانہ کی routine میں آتے ہیں۔',
    'Bilal A.': 'ناریل کے تیل سے خشک بال نرم اور سنبھالنے میں آسان ہوئے۔',
    'Zoya N.': 'بادام کا تیل شامپو سے پہلے آسانی سے لگتا ہے اور دھل جاتا ہے۔',
    'Usman T.': 'کلونجی کا تیل اچھا ہے اور ڈیلیوری جلد ہوئی۔',
    'Ayesha K.': 'ناریل کا تیل تازہ خوشبو دیتا ہے اور بال نرم محسوس ہوتے ہیں۔',
    'Ali Z.': 'بادام کا تیل نرم ہے۔ میں اسے داڑھی اور بالوں پر استعمال کرتا ہوں۔',
    'Eman F.': 'ڈیو سیٹ روزانہ کی routine اور سفر کے لیے بہترین ہے۔',
    'Daniyal M.': 'ہفتے کے آخر میں کلونجی کا تیل اسکیل پر ماساج کرتا ہوں۔',
    'Iqra B.': 'ناریل کا تیل لمبے بالوں پر اچھا کام کرتا ہے۔ کم مقدار کافی ہے۔',
    'Saad J.': 'بادام کا تیل ہلکا ہے اور شامپو سے پہلے بال کم خشک محسوس ہوتے ہیں۔',
    'Rida P.': 'ڈیو سیٹ اچھا gift ہے۔ دونوں تیل قدرتی محسوس ہوتے ہیں۔',
    'Fahad Q.': 'کلونجی کا تیل مضبوط ہے اور محفوظ پیک ہے۔',
    'Mariam V.': 'بادام کا تیل میری regular pre-wash treatment بن گیا ہے۔',
    'Omar C.': 'ناریل کا تیل نرم اور قدرتی ہے۔ میں اسے بال اور داڑھی پر استعمال کرتا ہوں۔',
    'Laiba D.': 'ناریل ماسک کے بعد بال نرم محسوس ہوئے۔ ڈیلیوری وقت پر ہوئی۔',
    'Ahmed U.': 'کلونجی کا تیل روایتی مضبوط خوشبو دیتا ہے۔ اسکیل ماساج کے لیے اچھا ہے۔',
    'Komal E.': 'ڈیو سیٹ میں دونوں تیل ہیں۔ deep conditioning کے لیے بہترین۔',
  },
}
