// English / Amharic text for the whole site.
// Loaded in <head> so a saved language is applied before the page is shown.
//
// In HTML:
//   data-i18n="key"                      replaces the element's text
//   data-i18n="key" data-i18n-html       same, for the strings below that contain markup
//   data-i18n-attr="placeholder:key"     replaces attributes (separate several with ;)
// In JavaScript: i18n.t('key', { placeholder: value })
(() => {
  const translations = {
    en: {
      'meta.title': 'Key printing & materials — Custom DTF Printing in Addis Ababa',
      'meta.description': 'Custom 60 cm DTF transfers in Addis Ababa. Estimate your print cost in ETB and prepare an order request.',
      'lang.toggle': 'አማርኛ',
      'brand.home': 'Key printing & materials home',
      'brand.first': 'Key',
      'brand.rest': 'printing & materials',
      'brand.tagline': 'Key printing & materials',
      'nav.label': 'Main navigation',
      'nav.pricing': 'Pricing',
      'nav.order': 'Request an order',
      'hero.location': 'ADDIS ABABA, ETHIOPIA call us at 0945577057 or 0980329014',
      'hero.title1': 'Big color.',
      'hero.title2': 'Zero limits.',
      'hero.description': 'Custom <strong>60 cm DTF transfers</strong> printed on PET film with <strong>CMYK + white ink</strong>. Your artwork arrives ready to heat-press onto tees, hoodies, and more.',
      'hero.estimate': 'Get an instant estimate',
      'hero.order': 'Request an order',
      'image.fallback': '60 cm direct-to-film transfer',
      'image.alt': 'A DTF printer producing a colorful lion design, beside a T-shirt and a tote bag',
      'image.tag': 'FULL-COLOR DTF',
      'image.caption1': '01 / DIRECT-TO-FILM',
      'image.caption2': '60 CM ROLL WIDTH',
      'spec.label': 'Transfer specifications',
      'spec.width': '60 cm width',
      'spec.widthText': 'Wide-format transfers',
      'spec.ink': 'CMYK + white',
      'spec.inkText': 'Vivid on dark fabrics',
      'spec.film': 'PET film',
      'spec.filmText': 'Clean, detailed prints',
      'spec.press': 'Ready to press',
      'spec.pressText': 'Apply with a heat press',
      'estimate.step': '01 / PRICING',
      'estimate.title': 'Price estimator',
      'estimate.intro': 'See what your print run will cost before you order.',
      'estimate.length': 'Transfer length',
      'estimate.meter': 'm',
      'estimate.quantity': 'Quantity',
      'estimate.total': 'Estimated total',
      'estimate.currency': 'ETB',
      'estimate.detailsOne': '{meters} m × {copies} copy × {rate} ETB/m',
      'estimate.detailsMany': '{meters} m × {copies} copies × {rate} ETB/m',
      'estimate.rate': 'Rate: {rate} ETB per meter',
      'estimate.note': 'Estimate only. Final pricing is confirmed by the shop.',
      'order.step': '02 / ORDER REQUEST',
      'order.title': 'Request an order',
      'order.intro': 'Prepare your contact and print details for the shop.',
      'order.name': 'Full name',
      'order.namePlaceholder': 'Your name',
      'order.phone': 'Phone number',
      'order.email': 'Email address',
      'order.fabric': 'Fabric type',
      'order.fabricSelect': 'Select fabric',
      'fabric.cotton': 'Cotton',
      'fabric.polyester': 'Polyester',
      'fabric.hoodie': 'Hoodie',
      'order.fileReady': 'My artwork file is ready to print',
      'order.submit': 'Prepare order request',
      'status.default': 'Downloads a request you can share. Nothing is sent from this site.',
      'status.checkFields': 'Check the highlighted fields before preparing your request.',
      'status.checkEstimate': 'Check the transfer length and quantity in the estimator first.',
      'status.done': 'Request prepared. Share the downloaded file with the shop; nothing was sent.',
      'error.length': 'Enter at least 0.01 m in 0.01 m increments.',
      'error.tooLarge': 'This print run is too large to estimate.',
      'error.quantity': 'Enter a whole number of copies (at least 1).',
      'error.name': 'Enter your full name.',
      'error.phone': 'Use +251 followed by 9 digits.',
      'error.email': 'Enter a valid email address.',
      'error.fabric': 'Select a fabric type.',
      'file.title': 'key printing & materials — 60 cm DTF order request',
      'file.name': 'Name: {value}',
      'file.phone': 'Phone: {value}',
      'file.email': 'Email: {value}',
      'file.fabric': 'Fabric: {value}',
      'file.ready': 'Artwork ready: {value}',
      'file.yes': 'Yes',
      'file.no': 'No',
      'file.length': 'Transfer length per copy: {value} m',
      'file.quantity': 'Quantity: {value}',
      'file.total': 'Estimated total: {value} ETB',
      'file.note': 'Final pricing is subject to shop confirmation.',
      'footer.brand1': 'key',
      'footer.brand2': 'print',
      'footer.materials': '/ materials',
      'footer.location': 'Addis Ababa, Ethiopia',
      'telegram.join': 'Join our Telegram Channel',
    },
    am: {
      'meta.title': 'Key printing & materials — በአዲስ አበባ የDTF ህትመት',
      'meta.description': 'በአዲስ አበባ በፍላጎትዎ የሚዘጋጁ የ60 ሴ.ሜ DTF ትራንስፈሮች። የህትመት ዋጋዎን በብር ያስሉ እና የትዕዛዝ ጥያቄ ያዘጋጁ።',
      'lang.toggle': 'English',
      'brand.home': 'Key printing & materials መነሻ',
      // The logo wordmark stays in Latin letters; the line under it is translated.
      'brand.first': 'Key',
      'brand.rest': 'printing & materials',
      'brand.tagline': 'የህትመት ሥራ እና ቁሳቁሶች',
      'nav.label': 'ዋና ማውጫ',
      'nav.pricing': 'ዋጋ',
      'nav.order': 'ትዕዛዝ ያስገቡ',
      'hero.location': 'አዲስ አበባ፣ ኢትዮጵያ በ0945577057 ወይም በ0980329014 ይደውሉልን',
      'hero.title1': 'ደማቅ ቀለም።',
      'hero.title2': 'ያለ ገደብ።',
      'hero.description': 'በPET ፊልም ላይ በ<strong>CMYK + ነጭ ቀለም</strong> የሚታተሙ፣ በፍላጎትዎ የሚዘጋጁ <strong>የ60 ሴ.ሜ DTF ትራንስፈሮች</strong>። ዲዛይንዎ በቲሸርት፣ በሁዲ እና በሌሎች አልባሳት ላይ በሙቀት ለመጫን ዝግጁ ሆኖ ይደርስዎታል።',
      'hero.estimate': 'የዋጋ ግምት ወዲያውኑ ያግኙ',
      'hero.order': 'ትዕዛዝ ያስገቡ',
      'image.fallback': 'የ60 ሴ.ሜ ዳይሬክት-ቱ-ፊልም ትራንስፈር',
      'image.alt': 'ባለቀለም የአንበሳ ዲዛይን የሚያትም የDTF ማተሚያ ማሽን፣ ከጎኑ ቲሸርት እና የጨርቅ ቦርሳ',
      'image.tag': 'ባለሙሉ ቀለም DTF',
      'image.caption1': '01 / ዳይሬክት-ቱ-ፊልም',
      'image.caption2': '60 ሴ.ሜ የጥቅል ስፋት',
      'spec.label': 'የትራንስፈር ዝርዝር መግለጫ',
      'spec.width': '60 ሴ.ሜ ስፋት',
      'spec.widthText': 'ሰፊ መጠን ያላቸው ትራንስፈሮች',
      'spec.ink': 'CMYK + ነጭ',
      'spec.inkText': 'በጠቆር ያሉ ጨርቆች ላይ ደማቅ',
      'spec.film': 'PET ፊልም',
      'spec.filmText': 'ጥርት ያለ፣ ዝርዝሩን የጠበቀ ህትመት',
      'spec.press': 'ለመጫን ዝግጁ',
      'spec.pressText': 'በሙቀት መጫኛ ማሽን የሚለጠፍ',
      'estimate.step': '01 / ዋጋ',
      'estimate.title': 'የዋጋ ማስያ',
      'estimate.intro': 'ከማዘዝዎ በፊት ህትመትዎ ምን ያህል እንደሚያስወጣ ይመልከቱ።',
      'estimate.length': 'የትራንስፈር ርዝመት',
      'estimate.meter': 'ሜ',
      'estimate.quantity': 'ብዛት',
      'estimate.total': 'ግምታዊ ጠቅላላ ዋጋ',
      'estimate.currency': 'ብር',
      'estimate.detailsOne': '{meters} ሜ × {copies} ቅጂ × {rate} ብር/ሜ',
      'estimate.detailsMany': '{meters} ሜ × {copies} ቅጂዎች × {rate} ብር/ሜ',
      'estimate.rate': 'ዋጋ፦ በሜትር {rate} ብር',
      'estimate.note': 'ይህ ግምት ብቻ ነው። የመጨረሻውን ዋጋ ሱቁ ያረጋግጣል።',
      'order.step': '02 / የትዕዛዝ ጥያቄ',
      'order.title': 'ትዕዛዝ ያስገቡ',
      'order.intro': 'ለሱቁ የሚያስፈልጉትን የእርስዎን አድራሻ እና የህትመት ዝርዝሮች ያዘጋጁ።',
      'order.name': 'ሙሉ ስም',
      'order.namePlaceholder': 'ስምዎ',
      'order.phone': 'ስልክ ቁጥር',
      'order.email': 'የኢሜይል አድራሻ',
      'order.fabric': 'የጨርቅ ዓይነት',
      'order.fabricSelect': 'ጨርቅ ይምረጡ',
      'fabric.cotton': 'ጥጥ',
      'fabric.polyester': 'ፖሊስተር',
      'fabric.hoodie': 'ሁዲ',
      'order.fileReady': 'የዲዛይን ፋይሌ ለህትመት ዝግጁ ነው',
      'order.submit': 'የትዕዛዝ ጥያቄ ያዘጋጁ',
      'status.default': 'ለሱቁ ሊያጋሩት የሚችሉት የጥያቄ ፋይል ይወርዳል። ከዚህ ድረ-ገጽ ምንም ነገር አይላክም።',
      'status.checkFields': 'ጥያቄዎን ከማዘጋጀትዎ በፊት ምልክት የተደረገባቸውን ቦታዎች ያስተካክሉ።',
      'status.checkEstimate': 'መጀመሪያ በዋጋ ማስያው ውስጥ ያለውን የትራንስፈር ርዝመት እና ብዛት ያስተካክሉ።',
      'status.done': 'ጥያቄዎ ተዘጋጅቷል። የወረደውን ፋይል ለሱቁ ያጋሩ፤ ምንም ነገር አልተላከም።',
      'error.length': 'ቢያንስ 0.01 ሜ ያስገቡ፤ በ0.01 ሜ ልዩነት መሆን አለበት።',
      'error.tooLarge': 'ይህ የህትመት መጠን ዋጋውን ለመገመት በጣም ትልቅ ነው።',
      'error.quantity': 'የቅጂዎችን ብዛት በሙሉ ቁጥር ያስገቡ (ቢያንስ 1)።',
      'error.name': 'ሙሉ ስምዎን ያስገቡ።',
      'error.phone': '+251 እና ከዚያ በኋላ 9 አሃዞችን ያስገቡ።',
      'error.email': 'ትክክለኛ የኢሜይል አድራሻ ያስገቡ።',
      'error.fabric': 'የጨርቅ ዓይነት ይምረጡ።',
      'file.title': 'key print — የ60 ሴ.ሜ DTF የትዕዛዝ ጥያቄ',
      'file.name': 'ስም፦ {value}',
      'file.phone': 'ስልክ፦ {value}',
      'file.email': 'ኢሜይል፦ {value}',
      'file.fabric': 'ጨርቅ፦ {value}',
      'file.ready': 'የዲዛይን ፋይል ዝግጁ ነው፦ {value}',
      'file.yes': 'አዎ',
      'file.no': 'አይደለም',
      'file.length': 'የአንድ ቅጂ የትራንስፈር ርዝመት፦ {value} ሜ',
      'file.quantity': 'ብዛት፦ {value}',
      'file.total': 'ግምታዊ ጠቅላላ ዋጋ፦ {value} ብር',
      'file.note': 'የመጨረሻው ዋጋ በሱቁ ማረጋገጫ ይወሰናል።',
      'footer.brand1': 'key',
      'footer.brand2': 'print',
      'footer.materials': '/ ቁሳቁሶች',
      'footer.location': 'አዲስ አበባ፣ ኢትዮጵያ',
      'telegram.join': 'የቴሌግራም ቻናላችንን ይቀላቀሉ',
    },
  };

  const storageKey = 'language';
  const root = document.documentElement;
  let language = 'en';
  // Storage can be blocked (e.g. strict privacy settings); the switcher still works without it.
  try {
    if (localStorage.getItem(storageKey) === 'am') language = 'am';
  } catch {}

  function t(key, values = {}) {
    const text = translations[language][key] ?? translations.en[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
  }

  function apply() {
    root.lang = language;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const text = t(element.dataset.i18n);
      if (element.hasAttribute('data-i18n-html')) element.innerHTML = text;
      else element.textContent = text;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach((element) => {
      element.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attribute, key] = pair.split(':');
        element.setAttribute(attribute, t(key));
      });
    });
    // The toggle is written in the language it switches to.
    document.getElementById('language-toggle').lang = language === 'en' ? 'am' : 'en';
    document.dispatchEvent(new Event('i18n:change'));
  }

  window.i18n = { t };
  root.lang = language;
  // Hide the English markup until it has been replaced, so it does not flash.
  if (language !== 'en') root.classList.add('i18n-loading');

  document.addEventListener('DOMContentLoaded', () => {
    try {
      apply();
    } finally {
      root.classList.remove('i18n-loading');
    }
    document.getElementById('language-toggle').addEventListener('click', () => {
      language = language === 'en' ? 'am' : 'en';
      try { localStorage.setItem(storageKey, language); } catch {}
      apply();
    });
  });
})();
