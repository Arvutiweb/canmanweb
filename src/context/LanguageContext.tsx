'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'et' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  et: {
    // Header
    nav_services: 'IT-Teenused',
    nav_business: 'Ärikliendile',
    nav_shop: 'E-Pood',
    nav_pricing: 'Hinnakiri',
    nav_about: 'Meist',
    nav_contact: 'Kontakt',
    nav_cart: 'Korv',
    search_placeholder: 'Otsi tooteid...',
    tagline: 'IT-TEENUSED • REMONT • ARVUTID',
    phone_cta: '+372 5652 062',
    
    // Hero
    hero_badge: 'USALDUSVÄÄRNE IT-PARTNER TALLINNAS • AASTAST 2004',
    hero_title_1: 'Professionaalsed ',
    hero_title_highlight: 'IT-teenused',
    hero_title_2: ' ja arvutite kiirhooldus',
    hero_subtitle: 'Arvutipargi lepinguline haldus ettevõtetele, riistvara kiirdiagnostika ja remont Canman töökojas (Lille 14, Tallinn) ning kogenud IT-tehniku väljakutsed kontorisse või koju.',
    btn_services: 'Vaata IT-teenuseid',
    btn_software_solutions: 'Tarkvaralahendused',
    btn_shop: 'Sales and Ordering',
    cookie_notice_title: 'Küpsiste ja kohaliku salvestuse teavitus',
    cookie_notice_body: 'Kasutame brauseri kohalikku salvestusruumi ostukorvi ja saidi eelistuste meelespidamiseks. Praegu ei kasuta me analüütika- ega reklaamiküpsiseid.',
    cookie_notice_dismiss: 'Selge',
    
    // Trust pills
    trust_diag: 'Diagnostika 24h',
    trust_warranty: 'Ametlik garantii',
    trust_location: 'Lille 14, Tallinn',
    trust_callout: 'Tehniku väljakutse',

    // Quick Help Box
    help_title: 'Vajad kohest IT-abi?',
    help_subtitle: 'Kiire lahendus era- ja äriklientidele',
    help_badge: 'VALMIS AITAMA',
    help_name_label: 'Sinu nimi ja ettevõte',
    help_name_placeholder: 'Nt. Jaan Tamm, Canman OÜ',
    help_phone_label: 'Telefoninumber *',
    help_attachment_label: 'Lisa fail või pilt (valikuline)',
    help_attachment_hint: 'JPG, PNG, WebP või PDF, kuni 3 MB.',
    help_choose_file: 'Vali fail',
    help_no_file_selected: 'Faili pole valitud',
    set_default_home_category: 'Määra avalehe vaikekategooriaks',
    default_home_category: 'Avalehe vaikekategooria',
    show_all_products: 'Näita kõiki tooteid',
    show_fewer_products: 'Näita vähem tooteid',
    help_attachment_error: 'Manus peab olema kuni 3 MB.',
    help_location_button: 'Jaga asukohta (valikuline)',
    help_location_requesting: 'Küsin asukoha luba...',
    help_location_shared: 'Asukoht lisatakse päringule.',
    help_location_denied: 'Asukohale ligipääsu ei antud; asukohta ei lisata.',
    help_location_unavailable: 'See brauser ei toeta asukoha jagamist.',
    help_data_notice: 'Päringuga saadetakse IP-aadress ning brauseri, operatsioonisüsteemi ja seadme tüübi info brauseri andmete põhjal. Päringu kuupäev ja kellaaeg lisatakse meilile. Asukoht lisatakse ainult siis, kui vajutad nuppu ja annad brauseris loa.',
    help_issue_label: 'Mis seadmega või murega on tegemist?',
    help_issue_placeholder: 'Nt. Sülearvuti ei käivitu, ekraan katki, võrk maas...',
    help_submit: 'Saada päring & Broneeri IT-tehnik',
    help_call_text: 'Või helista kohe:',
    help_sending: 'Saadan päringut...',
    help_send_error: 'Päringu saatmine ebaõnnestus. Palun proovi uuesti või helista meile.',
    help_success_title: 'Päring saadeti edukalt!',
    help_success_body: 'Täname! Meie tehnik võtab teiega ühendust esimesel võimalusel. Kiireloomulise mure korral helistage otse.',
    filter_title: 'Filtrid',
    filter_price: 'Hind',
    filter_min_price: 'Alates (€)',
    filter_max_price: 'Kuni (€)',
    filter_processor: 'Protsessor',
    filter_memory: 'Mälu',
    filter_disk: 'Ketas',
    filter_operating_system: 'Operatsioonisüsteem',
    filter_condition: 'Seisukord',
    filter_all: 'Kõik',
    shop_title: 'CANMAN COMPUTERS',
    shop_search: 'Otsi tooteid, brände või omadusi...',
    shop_filter_all: 'Kõik tooted',
    shop_filter_discount: 'Soodushinnaga',
    shop_filter_latest_discount: 'Uuemad soodushinnad',
    shop_btn_popular: 'Populaarsed',
    shop_btn_brands: 'Brändid',
    shop_btn_discount: 'Soodushinnaga',
    shop_btn_clear: 'Tühjenda filtrid',
    search_scope_all: 'Kõik kategooriad',
    search_scope_category: 'Aktiivne kategooria',
    search_scope_sku: 'SKU',
    palette_title: 'Värvipalett',
    palette_header: 'Päise värv',
    palette_help_panel: 'IT-abi akna värv',
    palette_help_input_background: 'Abivormi väljade taust',
    palette_help_input_text: 'Abivormi väljade tekst',
    palette_presets: 'Eelseadistused',
    palette_preset: 'Värvipaleti valik',
    palette_reset: 'Taasta algsed värvid',
    palette_close: 'Sulge värvipalett',

    // Sections
    sec_services_badge: 'PÕHITEENUSED',
    sec_services_title: 'Kõik IT-teenused ja arvutiremont ühest kohast',
    sec_pricing_badge: 'LÄBIPAISTEV HINNASTUS',
    sec_pricing_title: 'Standardtööde ja IT-Abi Hinnakiri',
    sec_shop_badge: 'CANMAN E-POOD',
    sec_shop_title: 'Kontrollitud arvutid, varuosad ja tehnika',
    sec_about_badge: 'ETTEVÕTTEST',
    sec_about_title: 'Canman Systems OÜ — 20+ aastat IT-kogemust Tallinnas',
    sec_contact_badge: 'VÕTA ÜHENDUST',
    sec_contact_title: 'Tule kohale või saada meile päring',
  },
  en: {
    // Header
    nav_services: 'IT Services',
    nav_business: 'For Business',
    nav_shop: 'Shop',
    nav_pricing: 'Price List',
    nav_about: 'About Us',
    nav_contact: 'Contact',
    nav_cart: 'Cart',
    search_placeholder: 'Search products...',
    tagline: 'IT SERVICES • REPAIR • COMPUTERS',
    phone_cta: '+372 5652 062',

    // Hero
    hero_badge: 'TRUSTED IT PARTNER IN TALLINN • SINCE 2004',
    hero_title_1: 'Professional ',
    hero_title_highlight: 'IT Services',
    hero_title_2: ' & Computer Maintenance',
    hero_subtitle: 'Contracted IT management for companies, fast hardware diagnostics & repair in Canman workshop (Lille 14, Tallinn), and on-site technician callouts to your office or home.',
    btn_services: 'View IT Services',
    btn_software_solutions: 'Software Solutions',
    btn_shop: 'Shop (Computers)',
    cookie_notice_title: 'Cookie and local storage notice',
    cookie_notice_body: 'We use your browser’s local storage to remember your cart and site preferences. We currently do not use analytics or advertising cookies.',
    cookie_notice_dismiss: 'Got it',

    // Trust pills
    trust_diag: 'Diagnostics 24h',
    trust_warranty: 'Official Warranty',
    trust_location: 'Lille 14, Tallinn',
    trust_callout: 'On-site Technician',

    // Quick Help Box
    help_title: 'Need Immediate IT Help?',
    help_subtitle: 'Fast solution for private & business clients',
    help_badge: 'READY TO HELP',
    help_name_label: 'Your name and company',
    help_name_placeholder: 'E.g. John Doe or Company Ltd',
    help_phone_label: 'Phone number *',
    help_attachment_label: 'Add a file or picture (optional)',
    help_attachment_hint: 'JPG, PNG, WebP, or PDF, up to 3 MB.',
    help_choose_file: 'Choose file',
    help_no_file_selected: 'No file selected',
    set_default_home_category: 'Set as default homepage category',
    default_home_category: 'Default homepage category',
    show_all_products: 'Show all products',
    show_fewer_products: 'Show fewer products',
    help_attachment_error: 'The attachment must be 3 MB or smaller.',
    help_location_button: 'Share location (optional)',
    help_location_requesting: 'Requesting location permission...',
    help_location_shared: 'Location will be included with your request.',
    help_location_denied: 'Location permission was not granted; location will not be included.',
    help_location_unavailable: 'This browser does not support location sharing.',
    help_data_notice: 'Your request includes your IP address and browser, operating system, and device type inferred from browser information. The request date and time are included in the email. Location is included only if you press the button and grant browser permission.',
    help_issue_label: 'What device or problem are you experiencing?',
    help_issue_placeholder: 'E.g. Laptop will not boot, broken screen, network down...',
    help_submit: 'Submit Request & Book Technician',
    help_call_text: 'Or call directly:',
    help_sending: 'Sending request...',
    help_send_error: 'The request could not be sent. Please try again or call us.',
    help_success_title: 'Your request was sent successfully!',
    help_success_body: 'Thank you. Our technician will contact you as soon as possible. For urgent help, call us directly.',
    filter_title: 'Filters',
    filter_price: 'Price',
    filter_min_price: 'From (€)',
    filter_max_price: 'To (€)',
    filter_processor: 'Processor',
    filter_memory: 'Memory',
    filter_disk: 'Disk',
    filter_operating_system: 'Operating system',
    filter_condition: 'Condition',
    filter_all: 'All',
    shop_title: 'CANMAN COMPUTERS',
    shop_search: 'Search products, brands, or specifications...',
    shop_filter_all: 'All products',
    shop_filter_discount: 'Discount price',
    shop_filter_latest_discount: 'Latest discounts',
    shop_btn_popular: 'Popular',
    shop_btn_brands: 'Brands',
    shop_btn_discount: 'Discounted price',
    shop_btn_clear: 'Clear filters',
    search_scope_all: 'All categories',
    search_scope_category: 'Active category',
    search_scope_sku: 'SKU',
    palette_title: 'Color palette',
    palette_header: 'Header color',
    palette_help_panel: 'IT help panel color',
    palette_help_input_background: 'Help form field background',
    palette_help_input_text: 'Help form field text',
    palette_presets: 'Presets',
    palette_preset: 'Color palette preset',
    palette_reset: 'Reset default colors',
    palette_close: 'Close color palette',

    // Sections
    sec_services_badge: 'CORE SERVICES',
    sec_services_title: 'All IT Services & Computer Repairs in One Place',
    sec_pricing_badge: 'TRANSPARENT PRICING',
    sec_pricing_title: 'Standard Service & IT Support Price List',
    sec_shop_badge: 'CANMAN SHOP',
    sec_shop_title: 'Tested Computers, Components & Hardware',
    sec_about_badge: 'ABOUT US',
    sec_about_title: 'Canman Systems OÜ — 20+ Years of IT Expertise in Tallinn',
    sec_contact_badge: 'GET IN TOUCH',
    sec_contact_title: 'Visit Our Workshop or Send an Inquiry',
  }
};

const LanguageContext = createContext<LanguageContextType>({
  lang: 'et',
  setLang: () => {},
  t: (key: string) => key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>('et');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('canman_lang') as Language;
      if (saved === 'et' || saved === 'en') {
        setLangState(saved);
      }
    } catch {
      // Ignore if localStorage unavailable
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem('canman_lang', newLang);
    } catch {
      // Ignore
    }
  };

  const t = (key: string): string => {
    return translations[lang]?.[key] || translations.et[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
