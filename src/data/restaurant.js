import { GALLERY_IMAGES, IMAGES } from './images.js';

export const RESTAURANT = {
  name: 'The Spice Kitchen By TSK',
  shortName: 'TSK',
  cuisine:
    'South Indian and Andhra-style, with biryanis, starters and Indian-Chinese favourites',
  address: {
    line1: '1st Floor, PNR Empire',
    line2: 'HMT Sathavahana Nagar, Kukatpally',
    cityStatePin: 'Hyderabad, Telangana 500072',
    full: '1st Floor, PNR Empire, HMT Sathavahana Nagar, Kukatpally, Hyderabad, Telangana 500072',
    floorNote: 'Located on the first floor of PNR Empire.',
  },
  phone: {
    display: '+91 63050 28228',
    href: 'tel:+916305028228',
  },
  coordinates: {
    lat: 17.4954824,
    lng: 78.3996503,
  },
  maps: {
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=The+Spice+Kitchen+TSK+KPHB+Hyderabad',
    embedUrl:
      'https://www.google.com/maps?q=The+Spice+Kitchen+TSK+KPHB+Hyderabad&output=embed',
  },
  hours: {
    openHour: 11,
    openMinute: 0,
    closeHour: 23,
    closeMinute: 0,
    summary: 'Every day, 11:00 AM to 11:00 PM',
    weekly: [
      { day: 'Monday', hours: '11:00 AM – 11:00 PM' },
      { day: 'Tuesday', hours: '11:00 AM – 11:00 PM' },
      { day: 'Wednesday', hours: '11:00 AM – 11:00 PM' },
      { day: 'Thursday', hours: '11:00 AM – 11:00 PM' },
      { day: 'Friday', hours: '11:00 AM – 11:00 PM' },
      { day: 'Saturday', hours: '11:00 AM – 11:00 PM' },
      { day: 'Sunday', hours: '11:00 AM – 11:00 PM' },
    ],
  },
  hero: {
    eyebrow: 'KPHB · Kukatpally · Hyderabad',
    headline: 'The Spice Kitchen By TSK',
    tagline:
      'South Indian and Andhra-style flavours, biryanis, and Indian-Chinese favourites in a calm first-floor dining room.',
    image: IMAGES.heroDiningRoom,
  },
  about: {
    eyebrow: 'The Dining Room',
    heading: 'A calm first-floor table in KPHB',
    body: 'Up on the first floor of PNR Empire in HMT Sathavahana Nagar, The Spice Kitchen By TSK is a dine-in family restaurant built for comfortable, unhurried meals. The kitchen prepares South Indian and Andhra-style dishes alongside biryanis, starters, and Indian-Chinese favourites, open every day from 11:00 AM to 11:00 PM.',
    facts: [
      { label: 'Seating', value: 'First floor, dine-in family restaurant' },
      { label: 'Kitchen', value: 'South Indian, Andhra, Biryani & Indian-Chinese' },
      { label: 'Hours', value: 'Daily, 11:00 AM – 11:00 PM' },
    ],
  },
  menuHighlights: [
    IMAGES.kajuKodiVepudu,
    IMAGES.biryani,
    IMAGES.muttonGheeRoast,
    IMAGES.apricotTruffle,
  ],
  menu: [
    {
      category: 'Starters',
      column: 'left',
      items: [
        {
          name: 'Konaseema Kodi Chips',
          description: 'Crisp chicken bites in the Konaseema style.',
          dietary: 'non-veg',
          price: '',
        },
        {
          name: 'Apollo Fish',
          description: 'Boneless fish starter in the Andhra style.',
          dietary: 'non-veg',
          price: '',
        },
        {
          name: 'TSK Kaju Kodi Vepudu',
          description: 'Pan-roasted chicken and cashew starter.',
          dietary: 'non-veg',
          price: '',
        },
        {
          name: 'Tangdi Kebab',
          description: 'Roasted chicken drumstick kebab.',
          dietary: 'non-veg',
          price: '',
        },
        {
          name: 'Paneer Roll',
          description: 'Warm roll filled with paneer.',
          dietary: 'veg',
          price: '',
        },
        {
          name: 'Egg Roll',
          description: 'Warm roll filled with egg.',
          dietary: 'non-veg',
          price: '',
        },
      ],
    },
    {
      category: 'Soups',
      column: 'left',
      items: [
        {
          name: 'Manchow Soup',
          description: 'Indian-Chinese style Manchow soup.',
          dietary: 'non-veg',
          price: '',
        },
        {
          name: 'Mutton Marag Soup',
          description: 'Slow-simmered mutton marag soup.',
          dietary: 'non-veg',
          price: '',
        },
      ],
    },
    {
      category: 'Biryani and Rice',
      column: 'right',
      items: [
        {
          name: 'Special Chicken Boneless Biryani',
          description: 'Biryani rice layered with boneless chicken.',
          dietary: 'non-veg',
          price: '',
        },
        {
          name: 'Mutton Biryani',
          description: 'Biryani cooked with mutton.',
          dietary: 'non-veg',
          price: '',
        },
        {
          name: 'Prawns Biryani',
          description: 'Biryani cooked with prawns.',
          dietary: 'non-veg',
          price: '',
        },
        {
          name: 'Mixed Non-Veg Fried Rice',
          description: 'Wok-tossed mixed non-veg fried rice.',
          dietary: 'non-veg',
          price: '',
        },
      ],
    },
    {
      category: 'Mains',
      column: 'right',
      items: [
        {
          name: 'Mutton Ghee Roast',
          description: 'Mutton roasted in ghee.',
          dietary: 'non-veg',
          price: '',
        },
      ],
    },
    {
      category: 'Dessert',
      column: 'right',
      items: [
        {
          name: 'Apricot Truffle',
          description: 'Chilled apricot truffle dessert.',
          dietary: 'veg',
          price: '',
        },
      ],
    },
  ],
  gallery: GALLERY_IMAGES,
  footer: {
    creditText: 'Website by Praveen',
    creditUrl: 'https://praveen.codes',
  },
};
