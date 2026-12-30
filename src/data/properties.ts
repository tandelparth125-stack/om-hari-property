export type Lang = 'hi' | 'en';

export type MediaType = 'image' | 'video';

export type PropertyCategory = 'home' | 'flat' | 'land' | 'office';

export interface GalleryMediaItem {
  id: string;
  type: MediaType;
  url: string;
  posterUrl?: string;
  titleHi: string;
  titleEn: string;
  captionHi: string;
  captionEn: string;
  locationHi: string;
  locationEn: string;
  category: PropertyCategory;
  priceLabelHi?: string;
  priceLabelEn?: string;
  updatedAt: string;
  source: 'local' | 'github';
}

export interface NewHomeListing {
  id: string;
  bhk: 1 | 2 | 3 | 4;
  titleHi: string;
  titleEn: string;
  locationHi: string;
  locationEn: string;
  priceLakhs: number; // 10 to 200 (10 Lakh to 2 Crore)
  areaSqFt: number;
  statusHi: string;
  statusEn: string;
  facingHi: string;
  facingEn: string;
  highlightsHi: string;
  highlightsEn: string;
  image?: string;
  featured?: boolean;
}

export interface RentalFlatListing {
  id: string;
  bhk: 1 | 2 | 3;
  furnished: boolean;
  monthlyRent: number; // 3000 to 30000
  deposit: number;
  titleHi: string;
  titleEn: string;
  locationHi: string;
  locationEn: string;
  areaSqFt: number;
  floorHi: string;
  floorEn: string;
  availableFromHi: string;
  availableFromEn: string;
  image?: string;
}

export interface LandParcelListing {
  id: string;
  bigha: number; // 1 to 300
  purpose: 'agricultural' | 'residential' | 'industrial' | 'highway';
  titleHi: string;
  titleEn: string;
  locationHi: string;
  locationEn: string;
  roadAccessHi: string;
  roadAccessEn: string;
  priceNoteHi: string;
  priceNoteEn: string;
  legalNoteHi: string;
  legalNoteEn: string;
}

export interface InquiryRecord {
  id: string;
  createdAt: string;
  intent: 'visit' | 'apply' | 'land' | 'loan' | 'office';
  propertyTitle: string;
  name: string;
  phone: string;
  preferredDate: string;
  budgetOrSize: string;
  message: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_modern_residence_1798662834664.jpg',
  villa3bhk: '/src/assets/images/home_3bhk_villa_1798662835685.jpg',
  interior4bhk: '/src/assets/images/home_4bhk_interior_1798662835562.jpg',
  flatFurnished: '/src/assets/images/flat_furnished_living_1798662835458.jpg',
  landAerial: '/src/assets/images/land_bigha_estate_1798662834858.jpg',
  officeBuilding: '/src/assets/images/office_mangalam_residency_1798662834940.jpg',
} as const;

export const OFFICE_INFO = {
  brandHi: 'ओम हरि प्रॉपर्टीज और कंसल्टेंसी',
  brandShortHi: 'ओम हरि प्रॉपर्टीज',
  brandEn: 'Om Hari Properties & Consultancy',
  brandShortEn: 'Om Hari Properties',
  addressHi:
    'ओम हरि कंसल्टेंसी, मंगलम रेज़िडेंसी, गोल्ड्डी सोलर फैक्ट्री नियर, विजल्पुर, गुजरात, नवसारी 396465',
  addressEn:
    'Om Hari Consultancy, Mangalam Residency, Near Goldi Solar Factory, Vijalpore, Navsari, Gujarat 396465',
  landmarkHi: 'गोल्ड्डी सोलर फैक्ट्री के पास · विजल्पुर, नवसारी',
  landmarkEn: 'Near Goldi Solar Factory · Vijalpore, Navsari',
  pinCode: '396465',
  hoursHi: 'सोमवार – रविवार · सुबह 9:30 से शाम 7:30 तक',
  hoursEn: 'Monday – Sunday · 9:30 AM to 7:30 PM',
  serviceAreaHi: 'विजल्पुर · नवसारी · जलालपोर · बिलीमोरा · चिखली · एनएच-48 कॉरिडोर',
  serviceAreaEn: 'Vijalpore · Navsari · Jalalpore · Bilimora · Chikhli · NH-48 Corridor',
  contactNameHi: 'टीना',
  contactNameEn: 'Tina',
  phone: '9016513147',
  phoneHref: 'tel:+919016513147',
  whatsappHref: 'https://wa.me/919016513147',
  instagramHandle: '@om_hari_propertydealer_navsari',
  instagramUrl: 'https://www.instagram.com/om_hari_propertydealer_navsari?jplx=d3k2cTdzbHA3NjVh',
};

export function formatPriceFromLakhs(lakhs: number, lang: Lang): string {
  if (lakhs >= 100) {
    const cr = lakhs / 100;
    const formatted = Number.isInteger(cr) ? cr.toString() : cr.toFixed(2).replace(/0$/, '');
    return lang === 'hi' ? `₹${formatted} करोड़` : `₹${formatted} Cr`;
  }
  return lang === 'hi' ? `₹${lakhs} लाख` : `₹${lakhs} Lakh`;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const DEFAULT_GALLERY_ITEMS: GalleryMediaItem[] = [
  {
    id: 'gal-1',
    type: 'image',
    url: IMAGES.hero,
    titleHi: 'प्रीमियम इंडिपेंडेंट बंगलो एन्क्लेव',
    titleEn: 'Premium Independent Bungalow Enclave',
    captionHi: 'चौड़े रोड, प्राइवेट गार्डन और आधुनिक वास्तुकला के साथ विजल्पुर में नया आवासीय विकल्प।',
    captionEn: 'Contemporary residential enclave with wide approach roads and private landscaped gardens in Vijalpore.',
    locationHi: 'विजल्पुर, नवसारी',
    locationEn: 'Vijalpore, Navsari',
    category: 'home',
    priceLabelHi: '₹1.35 करोड़ से',
    priceLabelEn: 'From ₹1.35 Cr',
    updatedAt: '2026-12-28',
    source: 'local',
  },
  {
    id: 'gal-2',
    type: 'image',
    url: IMAGES.villa3bhk,
    titleHi: '3 BHK डुप्लेक्स रो-हाउस सोसायटी',
    titleEn: '3 BHK Duplex Row-House Society',
    captionHi: 'कवर्ड पार्किंग, ग्लास बालकनी और शांत पारिवारिक गेटेड कॉलोनी।',
    captionEn: 'Covered parking, glass balcony frontage, and a quiet gated residential community.',
    locationHi: 'नवसारी रिंग रोड',
    locationEn: 'Navsari Ring Road',
    category: 'home',
    priceLabelHi: '₹58 लाख',
    priceLabelEn: '₹58 Lakh',
    updatedAt: '2026-12-26',
    source: 'local',
  },
  {
    id: 'gal-3',
    type: 'image',
    url: IMAGES.interior4bhk,
    titleHi: '4 BHK लग्ज़री लिविंग इंटीरियर',
    titleEn: '4 BHK Luxury Living Interior',
    captionHi: 'डबल-हाइट सीलिंग, इटालियन मार्बल फ्लोरिंग और प्राकृतिक रोशनी से भरपूर डिज़ाइन।',
    captionEn: 'Double-height living room with Italian marble flooring and abundant natural daylight.',
    locationHi: 'अलीपोर – विजल्पुर रोड',
    locationEn: 'Alipore – Vijalpore Road',
    category: 'home',
    priceLabelHi: '₹1.85 करोड़',
    priceLabelEn: '₹1.85 Cr',
    updatedAt: '2026-12-22',
    source: 'local',
  },
  {
    id: 'gal-4',
    type: 'image',
    url: IMAGES.flatFurnished,
    titleHi: 'फर्निश्ड 2 BHK किराए का फ्लैट',
    titleEn: 'Furnished 2 BHK Rental Flat',
    captionHi: 'सोफ़ा, डाइनिंग टेबल, मॉड्यूलर किचन और खुली बालकनी के साथ तुरंत शिफ्टिंग हेतु उपलब्ध।',
    captionEn: 'Move-in ready apartment with sofa, dining setup, modular kitchen, and sunlit balcony.',
    locationHi: 'मंगलम रेज़िडेंसी क्षेत्र',
    locationEn: 'Mangalam Residency Area',
    category: 'flat',
    priceLabelHi: '₹16,500 / माह',
    priceLabelEn: '₹16,500 / mo',
    updatedAt: '2026-12-20',
    source: 'local',
  },
  {
    id: 'gal-5',
    type: 'image',
    url: IMAGES.landAerial,
    titleHi: 'हाईवे-टच व कृषि लैंड पार्सल',
    titleEn: 'Highway-Touch & Agricultural Land Parcels',
    captionHi: '1 बीघा से 300 बीघा तक साफ़ टाइटल भूमि — निवेश, फ़ार्म और औद्योगिक उपयोग के लिए।',
    captionEn: 'Clear-title land from 1 to 300 Bigha suitable for agriculture, estates, and industrial corridors.',
    locationHi: 'नवसारी – एनएच-48 कॉरिडोर',
    locationEn: 'Navsari – NH-48 Corridor',
    category: 'land',
    priceLabelHi: '1 – 300 बीघा',
    priceLabelEn: '1 – 300 Bigha',
    updatedAt: '2026-12-18',
    source: 'local',
  },
  {
    id: 'gal-6',
    type: 'image',
    url: IMAGES.officeBuilding,
    titleHi: 'ओम हरि कंसल्टेंसी मुख्य कार्यालय',
    titleEn: 'Om Hari Consultancy Main Office',
    captionHi: 'मंगलम रेज़िडेंसी, गोल्ड्डी सोलर फैक्ट्री के पास — दस्तावेज़ जाँच व सीधी बातचीत के लिए पधारें।',
    captionEn: 'Mangalam Residency, near Goldi Solar Factory — visit us for verified records and site tours.',
    locationHi: 'विजल्पुर, नवसारी 396465',
    locationEn: 'Vijalpore, Navsari 396465',
    category: 'office',
    updatedAt: '2026-12-15',
    source: 'local',
  },
];

export const NEW_HOMES: NewHomeListing[] = [
  {
    id: 'home-1bhk-1',
    bhk: 1,
    titleHi: 'शिवम हाइट्स कॉम्पैक्ट रेज़िडेंस',
    titleEn: 'Shivam Heights Compact Residence',
    locationHi: 'गोल्ड्डी सोलर फैक्ट्री रोड, विजल्पुर',
    locationEn: 'Goldi Solar Factory Road, Vijalpore',
    priceLakhs: 10.5,
    areaSqFt: 580,
    statusHi: 'रेडी टू मूव',
    statusEn: 'Ready to Move',
    facingHi: 'पूर्व मुखी',
    facingEn: 'East Facing',
    highlightsHi: 'लिफ्ट · पार्किंग · लो मेंटेनेंस',
    highlightsEn: 'Lift · Parking · Low Maintenance',
  },
  {
    id: 'home-1bhk-2',
    bhk: 1,
    titleHi: 'नंदनवन स्मार्ट 1 BHK होम',
    titleEn: 'Nandanvan Smart 1 BHK Home',
    locationHi: 'रेलवे स्टेशन रोड, विजल्पुर',
    locationEn: 'Railway Station Road, Vijalpore',
    priceLakhs: 16,
    areaSqFt: 690,
    statusHi: 'नया निर्माण',
    statusEn: 'New Launch',
    facingHi: 'उत्तर मुखी',
    facingEn: 'North Facing',
    highlightsHi: 'मॉड्यूलर किचन · 24 घंटे पानी · लोन सुविधा',
    highlightsEn: 'Modular Kitchen · 24×7 Water · Loan Assistance',
  },
  {
    id: 'home-2bhk-1',
    bhk: 2,
    titleHi: 'आशीर्वाद एवेन्यू 2 BHK फ्लैट',
    titleEn: 'Aashirwad Avenue 2 BHK Flat',
    locationHi: 'मंगलम रेज़िडेंसी क्षेत्र, विजल्पुर',
    locationEn: 'Mangalam Residency Area, Vijalpore',
    priceLakhs: 28,
    areaSqFt: 1080,
    statusHi: 'रेडी टू मूव',
    statusEn: 'Ready to Move',
    facingHi: 'पूर्व मुखी',
    facingEn: 'East Facing',
    highlightsHi: 'बड़ी बालकनी · सीसीटीवी सुरक्षा · गार्डन',
    highlightsEn: 'Wide Balcony · CCTV Security · Garden',
    image: IMAGES.flatFurnished,
  },
  {
    id: 'home-2bhk-2',
    bhk: 2,
    titleHi: 'शुभम ग्रीन टेनामेंट',
    titleEn: 'Shubham Green Tenement',
    locationHi: 'इटालवा रोड, नवसारी',
    locationEn: 'Italva Road, Navsari',
    priceLakhs: 38,
    areaSqFt: 1240,
    statusHi: 'शीघ्र कब्ज़ा',
    statusEn: 'Near Possession',
    facingHi: 'उत्तर-पूर्व',
    facingEn: 'North-East',
    highlightsHi: 'इंडिपेंडेंट प्लॉट · पोर्च पार्किंग · टेरेस',
    highlightsEn: 'Independent Plot · Porch Parking · Terrace',
  },
  {
    id: 'home-3bhk-1',
    bhk: 3,
    titleHi: 'वृंदावन डुप्लेक्स विला',
    titleEn: 'Vrindavan Duplex Villa',
    locationHi: 'नवसारी – विजल्पुर रिंग रोड',
    locationEn: 'Navsari – Vijalpore Ring Road',
    priceLakhs: 58,
    areaSqFt: 1850,
    statusHi: 'रेडी टू मूव',
    statusEn: 'Ready to Move',
    facingHi: 'पूर्व मुखी',
    facingEn: 'East Facing',
    highlightsHi: 'गेटेड सोसायटी · कवर्ड पार्किंग · प्राइवेट लॉन',
    highlightsEn: 'Gated Society · Covered Parking · Private Lawn',
    image: IMAGES.villa3bhk,
    featured: true,
  },
  {
    id: 'home-3bhk-2',
    bhk: 3,
    titleHi: 'रॉयल पाम 3 BHK रो-हाउस',
    titleEn: 'Royal Palm 3 BHK Row-House',
    locationHi: 'कालीवाड़ी मेन रोड, नवसारी',
    locationEn: 'Kaliwadi Main Road, Navsari',
    priceLakhs: 86,
    areaSqFt: 2210,
    statusHi: 'निर्माणाधीन',
    statusEn: 'Under Construction',
    facingHi: 'पश्चिम-उत्तर',
    facingEn: 'North-West',
    highlightsHi: 'क्लब हाउस · सोलर रेडी रूफ · 3 बाथरूम',
    highlightsEn: 'Clubhouse · Solar-Ready Roof · 3 Baths',
  },
  {
    id: 'home-4bhk-1',
    bhk: 4,
    titleHi: 'नवसारी हेरिटेज 4 BHK बंगलो',
    titleEn: 'Navsari Heritage 4 BHK Bungalow',
    locationHi: 'अलीपोर – विजल्पुर हाइवे लिंक',
    locationEn: 'Alipore – Vijalpore Highway Link',
    priceLakhs: 135,
    areaSqFt: 3200,
    statusHi: 'रेडी टू मूव',
    statusEn: 'Ready to Move',
    facingHi: 'पूर्व मुखी',
    facingEn: 'East Facing',
    highlightsHi: 'डबल-हाइट लिविंग · 2 कार पार्किंग · गार्डन',
    highlightsEn: 'Double-Height Living · 2-Car Parking · Garden',
    image: IMAGES.hero,
    featured: true,
  },
  {
    id: 'home-4bhk-2',
    bhk: 4,
    titleHi: 'एलीट कोर्टयार्ड सिग्नेचर विला',
    titleEn: 'Elite Courtyard Signature Villa',
    locationHi: 'डांडी रोड प्रीमियम जोन, नवसारी',
    locationEn: 'Dandi Road Premium Zone, Navsari',
    priceLakhs: 195,
    areaSqFt: 4100,
    statusHi: 'सीमित इकाइयाँ',
    statusEn: 'Limited Units',
    facingHi: 'उत्तर मुखी',
    facingEn: 'North Facing',
    highlightsHi: 'इटालियन मार्बल · प्राइवेट सिट-आउट · होम ऑटोमेशन रेडी',
    highlightsEn: 'Italian Marble · Private Sit-out · Automation Ready',
    image: IMAGES.interior4bhk,
  },
];

export const RENTAL_FLATS: RentalFlatListing[] = [
  {
    id: 'rent-1',
    bhk: 1,
    furnished: false,
    monthlyRent: 3500,
    deposit: 7000,
    titleHi: '1 BHK बजट फ्लैट (बिना फर्नीचर)',
    titleEn: '1 BHK Budget Flat (Unfurnished)',
    locationHi: 'गोल्ड्डी सोलर के पास, विजल्पुर',
    locationEn: 'Near Goldi Solar, Vijalpore',
    areaSqFt: 480,
    floorHi: 'दूसरी मंज़िल',
    floorEn: '2nd Floor',
    availableFromHi: 'तुरंत उपलब्ध',
    availableFromEn: 'Immediate',
  },
  {
    id: 'rent-2',
    bhk: 1,
    furnished: true,
    monthlyRent: 7500,
    deposit: 15000,
    titleHi: '1 BHK वर्किंग प्रोफेशनल फ्लैट',
    titleEn: '1 BHK Working Professional Flat',
    locationHi: 'विजल्पुर मुख्य बाज़ार',
    locationEn: 'Vijalpore Main Market',
    areaSqFt: 560,
    floorHi: 'तीसरी मंज़िल',
    floorEn: '3rd Floor',
    availableFromHi: 'तुरंत उपलब्ध',
    availableFromEn: 'Immediate',
  },
  {
    id: 'rent-3',
    bhk: 2,
    furnished: false,
    monthlyRent: 8500,
    deposit: 20000,
    titleHi: '2 BHK फ़ैमिली अपार्टमेंट (बिना फर्नीचर)',
    titleEn: '2 BHK Family Apartment (Unfurnished)',
    locationHi: 'शांतिनगर, नवसारी',
    locationEn: 'Shantinagar, Navsari',
    areaSqFt: 980,
    floorHi: 'पहली मंज़िल',
    floorEn: '1st Floor',
    availableFromHi: 'अगले सप्ताह',
    availableFromEn: 'Next Week',
  },
  {
    id: 'rent-4',
    bhk: 2,
    furnished: true,
    monthlyRent: 16500,
    deposit: 33000,
    titleHi: '2 BHK पूर्णतः फर्निश्ड फ्लैट',
    titleEn: '2 BHK Fully Furnished Flat',
    locationHi: 'मंगलम रेज़िडेंसी परिसर, विजल्पुर',
    locationEn: 'Mangalam Residency Campus, Vijalpore',
    areaSqFt: 1120,
    floorHi: 'चौथी मंज़िल',
    floorEn: '4th Floor',
    availableFromHi: 'तुरंत उपलब्ध',
    availableFromEn: 'Immediate',
    image: IMAGES.flatFurnished,
  },
  {
    id: 'rent-5',
    bhk: 3,
    furnished: false,
    monthlyRent: 14000,
    deposit: 28000,
    titleHi: '3 BHK विशाल फ्लैट (बिना फर्नीचर)',
    titleEn: '3 BHK Spacious Flat (Unfurnished)',
    locationHi: 'लून्सीकुई रोड, नवसारी',
    locationEn: 'Lunsikui Road, Navsari',
    areaSqFt: 1420,
    floorHi: 'पाँचवीं मंज़िल',
    floorEn: '5th Floor',
    availableFromHi: 'तुरंत उपलब्ध',
    availableFromEn: 'Immediate',
  },
  {
    id: 'rent-6',
    bhk: 3,
    furnished: true,
    monthlyRent: 28500,
    deposit: 60000,
    titleHi: '3 BHK एग्जीक्यूटिव फर्निश्ड रेज़िडेंस',
    titleEn: '3 BHK Executive Furnished Residence',
    locationHi: 'रिंग रोड प्रीमियम टॉवर, नवसारी',
    locationEn: 'Ring Road Premium Tower, Navsari',
    areaSqFt: 1760,
    floorHi: 'सातवीं मंज़िल',
    floorEn: '7th Floor',
    availableFromHi: 'तुरंत उपलब्ध',
    availableFromEn: 'Immediate',
    image: IMAGES.interior4bhk,
  },
];

export const LAND_PARCELS: LandParcelListing[] = [
  {
    id: 'land-1',
    bigha: 2,
    purpose: 'residential',
    titleHi: 'आवासीय प्लॉटिंग उपयुक्त भूमि',
    titleEn: 'Residential Plotting Land',
    locationHi: 'विजल्पुर आउटस्कर्ट, नवसारी',
    locationEn: 'Vijalpore Outskirts, Navsari',
    roadAccessHi: '40 फीट पक्की सड़क',
    roadAccessEn: '40 ft Paved Road',
    priceNoteHi: 'संपर्क पर दर',
    priceNoteEn: 'Rate on Request',
    legalNoteHi: '7/12 क्लियर टाइटल',
    legalNoteEn: '7/12 Clear Title',
  },
  {
    id: 'land-2',
    bigha: 8,
    purpose: 'agricultural',
    titleHi: 'उपजाऊ कृषि एवं आम बागान भूमि',
    titleEn: 'Fertile Agricultural & Orchard Land',
    locationHi: 'जलालपोर – नवसारी बेल्ट',
    locationEn: 'Jalalpore – Navsari Belt',
    roadAccessHi: 'बोरवेल व नहर सुविधा',
    roadAccessEn: 'Borewell & Canal Access',
    priceNoteHi: 'संपर्क पर दर',
    priceNoteEn: 'Rate on Request',
    legalNoteHi: 'एकल स्वामित्व दस्तावेज़',
    legalNoteEn: 'Single Owner Record',
  },
  {
    id: 'land-3',
    bigha: 25,
    purpose: 'highway',
    titleHi: 'एनएच-48 हाईवे फ्रंटेज निवेश लैंड',
    titleEn: 'NH-48 Highway Frontage Land',
    locationHi: 'नवसारी – चिखली हाईवे कॉरिडोर',
    locationEn: 'Navsari – Chikhli Highway Corridor',
    roadAccessHi: 'सीधा नेशनल हाईवे फ्रंट',
    roadAccessEn: 'Direct National Highway Front',
    priceNoteHi: 'संपर्क पर दर',
    priceNoteEn: 'Rate on Request',
    legalNoteHi: 'NA प्रक्रिया योग्य',
    legalNoteEn: 'Eligible for NA Conversion',
  },
  {
    id: 'land-4',
    bigha: 75,
    purpose: 'industrial',
    titleHi: 'इंडस्ट्रियल व वेयरहाउस क्लस्टर भूमि',
    titleEn: 'Industrial & Warehouse Cluster Land',
    locationHi: 'गोल्ड्डी सोलर इंडस्ट्रियल ज़ोन लिंक',
    locationEn: 'Goldi Solar Industrial Zone Link',
    roadAccessHi: 'हेवी व्हीकल 60 फीट रोड',
    roadAccessEn: '60 ft Heavy Vehicle Road',
    priceNoteHi: 'संपर्क पर दर',
    priceNoteEn: 'Rate on Request',
    legalNoteHi: 'क्लियर सर्च रिपोर्ट',
    legalNoteEn: 'Clear Search Report',
  },
  {
    id: 'land-5',
    bigha: 180,
    purpose: 'agricultural',
    titleHi: 'बड़ा कृषि / फ़ार्महाउस लैंड बैंक',
    titleEn: 'Large Agricultural / Farmhouse Land Bank',
    locationHi: 'बिलीमोरा – नवसारी ग्रामीण क्षेत्र',
    locationEn: 'Bilimora – Navsari Rural Belt',
    roadAccessHi: 'डामर रोड + बिजली लाइन',
    roadAccessEn: 'Tar Road + Power Line',
    priceNoteHi: 'संपर्क पर दर',
    priceNoteEn: 'Rate on Request',
    legalNoteHi: 'सत्यापित दस्तावेज़ उपलब्ध',
    legalNoteEn: 'Verified Records Available',
  },
  {
    id: 'land-6',
    bigha: 300,
    purpose: 'industrial',
    titleHi: 'मेगा इंडस्ट्रियल / टाउनशिप लैंड पार्सल',
    titleEn: 'Mega Industrial / Township Land Parcel',
    locationHi: 'दक्षिण गुजरात मुख्य कॉरिडोर',
    locationEn: 'South Gujarat Primary Corridor',
    roadAccessHi: 'हाईवे व रेल कनेक्टिविटी',
    roadAccessEn: 'Highway & Rail Connectivity',
    priceNoteHi: 'सीधी बैठक पर दर',
    priceNoteEn: 'Direct Meeting Rate',
    legalNoteHi: 'पूर्ण विधिक समन्वय',
    legalNoteEn: 'Full Legal Coordination',
  },
];

export const COPY = {
  hi: {
    navGallery: 'गैलरी',
    navHomes: 'न्यू होम',
    navFlats: 'फ्लैट किराया',
    navLand: 'लैंड',
    navLoan: 'लोन',
    navOffice: 'ऑफिस',
    navCta: 'विजिट बुक करें',
    langToggle: 'English',
    heroKicker: 'विजल्पुर, नवसारी · गुजरात 396465',
    heroTitle: 'नवसारी में घर, किराए के फ्लैट और ज़मीन के लिए भरोसेमंद परामर्श',
    heroSubtitle:
      'ओम हरि प्रॉपर्टीज और कंसल्टेंसी के साथ 1 से 4 BHK न्यू होम, फर्निश्ड व अनफर्निश्ड फ्लैट और 1 से 300 बीघा तक की साफ़ टाइटल भूमि सीधे देखें।',
    heroPrimaryCta: 'न्यू होम देखें',
    heroSecondaryCta: 'GitHub गैलरी सिंक करें',
    statHomes: '₹10 लाख – ₹2 करोड़',
    statHomesLabel: 'न्यू होम (1, 2, 3, 4 BHK)',
    statFlats: '₹3,000 – ₹30,000',
    statFlatsLabel: 'किराए के फ्लैट (प्रति माह)',
    statLand: '1 – 300 बीघा',
    statLandLabel: 'कृषि, आवासीय व इंडस्ट्रियल लैंड',
    statGithub: 'लाइव GitHub अपडेट',
    statGithubLabel: 'नए फ़ोटो और वीडियो सीधे जोड़ें',
    galleryTitle: 'प्रॉपर्टी फ़ोटो और वीडियो गैलरी',
    gallerySubtitle:
      'इस मुख्य सेक्शन को सीधे अपने GitHub रिपॉजिटरी से जोड़ें — जैसे ही आप वहाँ नए फ़ोटो या वीडियो अपलोड करेंगे, वे यहाँ स्वतः दिखेंगे।',
    homesTitle: 'न्यू होम (बिक्री के लिए)',
    homesSubtitle:
      '1, 2, 3 और 4 BHK के चयनित विकल्प — ₹10 लाख से ₹2 करोड़ तक के बजट में।',
    flatsTitle: 'फ्लैट (किराए के लिए)',
    flatsSubtitle:
      'मासिक किराया ₹3,000 से ₹30,000 तक — 1, 2 और 3 BHK विकल्प, फर्नीचर के साथ और बिना फर्नीचर के।',
    landTitle: 'लैंड (ज़मीन की खरीद-बिक्री)',
    landSubtitle:
      '1 बीघा से 300 बीघा तक कृषि, आवासीय, हाईवे-टच और इंडस्ट्रियल भूमि की सत्यापित जानकारी।',
    loanTitle: 'फास्ट होम और पर्सनल लोन',
    loanSubtitle:
      'कम दस्तावेज़ और तेज़ बैंक समन्वय के साथ होम लोन व पर्सनल लोन की सीधी सहायता — नीचे EMI जांचें और अप्लाई करें।',
    officeTitle: 'हमारा ऑफिस विजिट करें',
    officeSubtitle:
      'प्रॉपर्टी दस्तावेज़ देखने, लोकेशन समझने और सीधी सलाह लेने के लिए हमारे विजल्पुर कार्यालय में अवश्य पधारें।',
    visitBtn: 'विजिट करें',
    applyBtn: 'अप्लाई करें',
    landInquiryBtn: 'संपर्क करें',
    copyAddress: 'पता कॉपी करें',
    addressCopied: 'पता कॉपी हो गया',
    allFilter: 'सभी',
    furnished: 'फर्नीचर के साथ',
    unfurnished: 'बिना फर्नीचर के',
    photosFilter: 'फ़ोटो',
    videosFilter: 'वीडियो',
    connectGithub: 'GitHub से कनेक्ट करें',
    refreshMedia: 'अपडेट जांचें',
    closePanel: 'बंद करें',
  },
  en: {
    navGallery: 'Gallery',
    navHomes: 'New Homes',
    navFlats: 'Rent Flats',
    navLand: 'Land',
    navLoan: 'Loans',
    navOffice: 'Office',
    navCta: 'Book Visit',
    langToggle: 'हिंदी',
    heroKicker: 'Vijalpore, Navsari · Gujarat 396465',
    heroTitle: 'Trusted Property Consultancy for Homes, Rentals & Land in Navsari',
    heroSubtitle:
      'Explore 1 to 4 BHK new homes, furnished and unfurnished rental flats, and clear-title land parcels from 1 to 300 Bigha with Om Hari Properties & Consultancy.',
    heroPrimaryCta: 'Explore New Homes',
    heroSecondaryCta: 'Sync GitHub Media',
    statHomes: '₹10 Lakh – ₹2 Cr',
    statHomesLabel: 'New Homes (1, 2, 3, 4 BHK)',
    statFlats: '₹3,000 – ₹30,000',
    statFlatsLabel: 'Rental Flats (per month)',
    statLand: '1 – 300 Bigha',
    statLandLabel: 'Agricultural, NA & Industrial Land',
    statGithub: 'Live GitHub Feed',
    statGithubLabel: 'Push photos & videos directly',
    galleryTitle: 'Live Property Photo & Video Gallery',
    gallerySubtitle:
      'Connect this featured section directly to your public GitHub repository so newly uploaded property photos and videos appear immediately.',
    homesTitle: 'New Homes (For Sale)',
    homesSubtitle:
      'Curated 1, 2, 3, and 4 BHK options ranging from ₹10 Lakh to ₹2 Crore.',
    flatsTitle: 'Flats (For Rent)',
    flatsSubtitle:
      'Monthly rent ₹3,000 to ₹30,000 across 1, 2, and 3 BHK furnished and unfurnished apartments.',
    landTitle: 'Land (Buy & Sell)',
    landSubtitle:
      'Verified land availability from 1 Bigha to 300 Bigha across agricultural, residential, highway, and industrial corridors.',
    loanTitle: 'Fast Home & Personal Loans',
    loanSubtitle:
      'Quick bank coordination and minimal paperwork for home and personal loans — estimate your EMI and apply directly below.',
    officeTitle: 'Visit Our Office',
    officeSubtitle:
      'Meet us in person at our Vijalpore office to inspect property records, discuss requirements, and schedule site visits.',
    visitBtn: 'Book Visit',
    applyBtn: 'Apply',
    landInquiryBtn: 'Inquire Now',
    copyAddress: 'Copy Address',
    addressCopied: 'Address Copied',
    allFilter: 'All',
    furnished: 'Furnished',
    unfurnished: 'Unfurnished',
    photosFilter: 'Photos',
    videosFilter: 'Videos',
    connectGithub: 'Connect GitHub',
    refreshMedia: 'Refresh Feed',
    closePanel: 'Close',
  },
} as const;
