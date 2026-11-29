'use client';

import { useState } from 'react';

type MenuItem = {
  id: string;
  sourceIndex?: number;
  name: string;
  description?: string;
  price: string;
  time: string;
};

type MenuGroup = {
  title?: string;
  caption: string;
  firstColLabel: string;
  thirdColLabel: string;
  items: MenuItem[];
};

type MenuCategory = {
  id: 'women' | 'men' | 'aftercare';
  heading: React.ReactNode;
  intro?: string;
  groups: MenuGroup[];
};

const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'women',
    heading: 'Women’s waxing',
    groups: [
      {
        title: 'Brazilian & bikini',
        caption: 'Women’s waxing: Brazilian & bikini',
        firstColLabel: 'Service',
        thirdColLabel: 'Time',
        items: [
          {
            id: 'service-1',
            sourceIndex: 1,
            name: 'Woman’s Brazilian (New Client)',
            description:
              'Brazilian coverage including the butt strip, with aftercare samples for your first visit.',
            price: '$70',
            time: '15 min',
          },
          {
            id: 'service-2',
            sourceIndex: 2,
            name: 'Woman’s Brazilian (3 to 4 weeks)',
            description:
              'Brazilian maintenance including the butt strip, for visits 3 to 4 weeks apart.',
            price: '$55',
            time: '15 min',
          },
          {
            id: 'service-3',
            sourceIndex: 3,
            name: 'Woman’s Brazilian (5+ weeks)',
            description:
              'Brazilian maintenance including the butt strip, after 5 or more weeks.',
            price: '$65',
            time: '15 min',
          },
          {
            id: 'service-4',
            sourceIndex: 4,
            name: "Woman's Luxe Brazilian",
            description: 'Brazilian waxing followed by a hydrating mask.',
            price: '$75',
            time: '30 min',
          },
          {
            id: 'service-5',
            sourceIndex: 5,
            name: 'Woman’s Bikini Full (New Client)',
            description:
              'Front bikini area including the labia, without the butt strip. Includes first visit aftercare samples.',
            price: '$60',
            time: '15 min',
          },
          {
            id: 'service-6',
            sourceIndex: 6,
            name: 'Woman’s Bikini Full (3 to 4 Weeks)',
            description:
              'Front bikini maintenance without the butt strip, at 3 to 4 weeks.',
            price: '$50',
            time: '15 min',
          },
          {
            id: 'service-7',
            sourceIndex: 7,
            name: 'Woman’s Bikini Full (5+ Weeks)',
            description:
              'Front bikini maintenance without the butt strip, at 5 or more weeks.',
            price: '$55',
            time: '15 min',
          },
          {
            id: 'service-8',
            sourceIndex: 8,
            name: 'Woman’s Bikini Line',
            description: 'Hair removal along the outer swimsuit edges.',
            price: '$45',
            time: '15 min',
          },
          {
            id: 'service-11',
            sourceIndex: 11,
            name: 'Inner Thigh',
            description: 'Hair removal from the upper inner thigh area.',
            price: '$15',
            time: '10 min',
          },
          {
            id: 'service-12',
            sourceIndex: 12,
            name: 'Butt Strip',
            description: 'Hair removal from between the buttocks.',
            price: '$15',
            time: '10 min',
          },
          {
            id: 'service-13',
            sourceIndex: 13,
            name: "Woman's Full Butt",
            description: 'Hair removal from the buttocks and between the cheeks.',
            price: '$35',
            time: '15 min',
          },
        ],
      },
      {
        title: 'Waxing bundles & full body',
        caption: 'Women’s waxing: Waxing bundles & full body',
        firstColLabel: 'Service',
        thirdColLabel: 'Time',
        items: [
          {
            id: 'service-14',
            sourceIndex: 14,
            name: "Woman's Complete Confidence",
            description: 'Brazilian, full legs and underarms.',
            price: '$135',
            time: '60 min',
          },
          {
            id: 'service-15',
            sourceIndex: 15,
            name: "Woman's Flawless Trio",
            description: 'Underarms, Brazilian and full face.',
            price: '$100',
            time: '45 min',
          },
          {
            id: 'service-16',
            sourceIndex: 16,
            name: "Woman's Smooth Essentials",
            description: 'Underarms, bikini line and half legs.',
            price: '$90',
            time: '35 min',
          },
          {
            id: 'service-17',
            sourceIndex: 17,
            name: "Woman's Bare Basics",
            description: 'Eyebrows, upper lip and bikini line.',
            price: '$55',
            time: '30 min',
          },
          {
            id: 'service-18',
            sourceIndex: 18,
            name: "Woman's Fresh Look",
            description: 'Eyebrows, upper lip and full arms.',
            price: '$60',
            time: '30 min',
          },
          {
            id: 'service-19',
            sourceIndex: 19,
            name: "Woman's Full Body",
            description: 'Body waxing from neck to toe.',
            price: '$275',
            time: '150 min',
          },
          {
            id: 'service-20',
            sourceIndex: 20,
            name: "Woman's Full Face and Body Wax",
            description: 'Combined face and full body waxing.',
            price: '$375',
            time: '165 min',
          },
        ],
      },
      {
        title: 'Body waxing',
        caption: 'Women’s waxing: Body waxing',
        firstColLabel: 'Service',
        thirdColLabel: 'Time',
        items: [
          {
            id: 'service-21',
            sourceIndex: 21,
            name: "Woman's Upper Legs",
            description: 'Hair removal from the knees to the upper thighs.',
            price: '$50',
            time: '20 min',
          },
          {
            id: 'service-22',
            sourceIndex: 22,
            name: "Woman's Lower Legs",
            description: 'Hair removal from the knees to the ankles.',
            price: '$50',
            time: '20 min',
          },
          {
            id: 'service-23',
            sourceIndex: 23,
            name: "Woman's Full Legs",
            description: 'Hair removal from the upper thighs to the toes.',
            price: '$85',
            time: '45 min',
          },
          {
            id: 'service-24',
            sourceIndex: 24,
            name: 'Under Arms',
            description: 'Hair removal from the underarm area.',
            price: '$20',
            time: '10 min',
          },
          {
            id: 'service-25',
            sourceIndex: 25,
            name: 'Upper Arms',
            description: 'Hair removal from the upper arm area.',
            price: '$40',
            time: '15 min',
          },
          {
            id: 'service-26',
            sourceIndex: 26,
            name: 'Lower Arms',
            description: 'Hair removal from the elbows to the fingers.',
            price: '$40',
            time: '15 min',
          },
          {
            id: 'service-27',
            sourceIndex: 27,
            name: 'Full Arms',
            description:
              'Hair removal from the upper and lower arms, including elbows and hands.',
            price: '$50',
            time: '20 min',
          },
          {
            id: 'service-28',
            sourceIndex: 28,
            name: 'Full Chest',
            description: 'Hair removal across the chest area.',
            price: '$35',
            time: '20 min',
          },
          {
            id: 'service-29',
            sourceIndex: 29,
            name: 'Chest Strip',
            description: 'A narrow strip of hair removal through the center of the chest.',
            price: '$20',
            time: '10 min',
          },
          {
            id: 'service-30',
            sourceIndex: 30,
            name: 'Neck',
            description: 'Hair removal from the neck area.',
            price: '$10',
            time: '10 min',
          },
          {
            id: 'service-31',
            sourceIndex: 31,
            name: 'Shoulders',
            description: 'Hair removal from the shoulder area.',
            price: '$20',
            time: '10 min',
          },
          {
            id: 'service-32',
            sourceIndex: 32,
            name: 'Upper Back',
            description: 'Hair removal from the upper back.',
            price: '$35',
            time: '15 min',
          },
          {
            id: 'service-33',
            sourceIndex: 33,
            name: 'Lower Back',
            description: 'Hair removal from the middle of the back to the waistline.',
            price: '$35',
            time: '15 min',
          },
          {
            id: 'service-34',
            sourceIndex: 34,
            name: 'Full Back',
            description: 'Hair removal across the upper, middle and lower back.',
            price: '$65',
            time: '20 min',
          },
          {
            id: 'service-35',
            sourceIndex: 35,
            name: 'Stomach Strip',
            description: 'A narrow strip of hair removal on the stomach.',
            price: '$10',
            time: '10 min',
          },
          {
            id: 'service-36',
            sourceIndex: 36,
            name: 'Full Stomach',
            description: 'Hair removal from below the chest to the lower abdomen.',
            price: '$40',
            time: '20 min',
          },
          {
            id: 'service-47',
            sourceIndex: 47,
            name: 'Toes',
            description: 'Hair removal from the toes.',
            price: '$10',
            time: '5 min',
          },
          {
            id: 'service-48',
            sourceIndex: 48,
            name: 'Hands',
            description: 'Hair removal from the hands.',
            price: '$15',
            time: '10 min',
          },
        ],
      },
      {
        title: 'Face & brows',
        caption: 'Women’s waxing: Face & brows',
        firstColLabel: 'Service',
        thirdColLabel: 'Time',
        items: [
          {
            id: 'service-37',
            sourceIndex: 37,
            name: 'Full Face',
            description:
              'Includes brows, upper lip, lower lip, chin, cheeks and sideburns.',
            price: '$55',
            time: '30 min',
          },
          {
            id: 'service-38',
            sourceIndex: 38,
            name: 'Eyebrows',
            description: 'Brow shaping with waxing, trimming and tweezing as needed.',
            price: '$15',
            time: '10 min',
          },
          {
            id: 'service-39',
            sourceIndex: 39,
            name: 'Upper Lip',
            description: 'Hair removal above the upper lip.',
            price: '$10',
            time: '10 min',
          },
          {
            id: 'service-40',
            sourceIndex: 40,
            name: 'Lower Lip',
            description: 'Hair removal below the lower lip.',
            price: '$10',
            time: '10 min',
          },
          {
            id: 'service-41',
            sourceIndex: 41,
            name: 'Ears',
            description: 'Hair removal along the inner and outer edges of the ears.',
            price: '$12',
            time: '10 min',
          },
          {
            id: 'service-42',
            sourceIndex: 42,
            name: 'Side Burn',
            description: 'Hair removal from the sideburn area.',
            price: '$10',
            time: '10 min',
          },
          {
            id: 'service-43',
            sourceIndex: 43,
            name: 'Cheeks',
            description: 'Hair removal from the cheeks.',
            price: '$10',
            time: '10 min',
          },
          {
            id: 'service-44',
            sourceIndex: 44,
            name: 'Chin',
            description: 'Hair removal from the chin and just below the jawline.',
            price: '$10',
            time: '10 min',
          },
          {
            id: 'service-45',
            sourceIndex: 45,
            name: 'Nose',
            description: 'Nose hair grooming.',
            price: '$10',
            time: '10 min',
          },
          {
            id: 'service-46',
            sourceIndex: 46,
            name: 'Hairline',
            description: 'Hair removal along the hairline.',
            price: '$10',
            time: '10 min',
          },
        ],
      },
      {
        title: 'Bikini skin treatments',
        caption: 'Women’s waxing: Bikini skin treatments',
        firstColLabel: 'Service',
        thirdColLabel: 'Time',
        items: [
          {
            id: 'service-9',
            sourceIndex: 9,
            name: 'Vagacials',
            description:
              'Bikini area cleansing, exfoliation, steam, extractions as needed, a mask and serums. Schedule 3 to 4 days before or after waxing.',
            price: '$65',
            time: '45 min',
          },
          {
            id: 'service-10',
            sourceIndex: 10,
            name: 'Bikini Pore Detox',
            description: 'Steam and extractions for the bikini line.',
            price: '$35',
            time: '15 min',
          },
        ],
      },
    ],
  },
  {
    id: 'men',
    heading: 'Men’s waxing',
    groups: [
      {
        title: 'Brazilian & bikini',
        caption: 'Men’s waxing: Brazilian & bikini',
        firstColLabel: 'Service',
        thirdColLabel: 'Time',
        items: [
          {
            id: 'service-50',
            sourceIndex: 50,
            name: "Men's Brazilian + Restoration",
            description:
              'Men’s Brazilian including the butt strip, followed by a hydrating mask.',
            price: '$100',
            time: '45 min',
          },
          {
            id: 'service-51',
            sourceIndex: 51,
            name: "Men's Brazilian (New Client)",
            description:
              'Full intimate hair removal including the butt strip, with aftercare samples for your first visit.',
            price: '$90',
            time: '20 min',
          },
          {
            id: 'service-52',
            sourceIndex: 52,
            name: "Men's Brazilian (3 to 4 Weeks)",
            description:
              'Brazilian maintenance including the butt strip, at 3 to 4 weeks.',
            price: '$80',
            time: '20 min',
          },
          {
            id: 'service-53',
            sourceIndex: 53,
            name: "Men's Brazilian (5+ Weeks Regrowth)",
            description:
              'Brazilian maintenance after 5 or more weeks. Confirm butt strip coverage with Vanessa when booking.',
            price: '$85',
            time: '20 min',
          },
          {
            id: 'service-54',
            sourceIndex: 54,
            name: "Men's Bikini Full (New Client)",
            description:
              'Front intimate hair removal without the butt strip, with first visit aftercare samples.',
            price: '$85',
            time: '20 min',
          },
          {
            id: 'service-55',
            sourceIndex: 55,
            name: "Men's Bikini Full (3 to 4 Weeks)",
            description:
              'Front intimate maintenance without the butt strip, at 3 to 4 weeks.',
            price: '$75',
            time: '20 min',
          },
          {
            id: 'service-56',
            sourceIndex: 56,
            name: "Men's Bikini Full (5+ Weeks)",
            description:
              'Front intimate maintenance without the butt strip, at 5 or more weeks.',
            price: '$80',
            time: '25 min',
          },
          {
            id: 'service-57',
            sourceIndex: 57,
            name: "Men's Bikini Line",
            description: 'Hair removal along the outer bikini edges and upper thighs.',
            price: '$60',
            time: '15 min',
          },
          {
            id: 'service-66',
            sourceIndex: 66,
            name: 'Butt Strip',
            description: 'Hair removal from between the buttocks.',
            price: '$20',
            time: '10 min',
          },
          {
            id: 'service-67',
            sourceIndex: 67,
            name: "Men's Full Butt",
            description: 'Hair removal from the buttocks and between the cheeks.',
            price: '$50',
            time: '15 min',
          },
          {
            id: 'service-68',
            sourceIndex: 68,
            name: 'Inner Thigh',
            description: 'Hair removal from the upper inner thigh area.',
            price: '$20',
            time: '10 min',
          },
        ],
      },
      {
        title: 'Waxing bundles & full body',
        caption: 'Men’s waxing: Waxing bundles & full body',
        firstColLabel: 'Service',
        thirdColLabel: 'Time',
        items: [
          {
            id: 'service-58',
            sourceIndex: 58,
            name: 'The Gentleman',
            description: 'Brazilian including the butt strip, plus underarms.',
            price: '$85',
            time: '30 min',
          },
          {
            id: 'service-59',
            sourceIndex: 59,
            name: 'The Grand Gentleman',
            description: 'Brazilian including the butt strip, plus full chest.',
            price: '$110',
            time: '45 min',
          },
          {
            id: 'service-60',
            sourceIndex: 60,
            name: "The Gentleman's Full Groom",
            description:
              'Brazilian including the butt strip, full chest, full stomach and full back.',
            price: '$220',
            time: '80 min',
          },
          {
            id: 'service-61',
            sourceIndex: 61,
            name: 'The Gentleman’s Reserve',
            description: 'Brazilian including the butt strip, plus full back.',
            price: '$135',
            time: '45 min',
          },
          {
            id: 'service-62',
            sourceIndex: 62,
            name: 'The Athletic Finish',
            description: 'Men’s full arms and full legs.',
            price: '$180',
            time: '60 min',
          },
          {
            id: 'service-63',
            sourceIndex: 63,
            name: "Men's Full Body Wax",
            description: 'Body waxing from neck to toe.',
            price: '$475',
            time: '165 min',
          },
        ],
      },
      {
        title: 'Body waxing',
        caption: 'Men’s waxing: Body waxing',
        firstColLabel: 'Service',
        thirdColLabel: 'Time',
        items: [
          {
            id: 'service-69',
            sourceIndex: 69,
            name: "Men's Chest Strip",
            description: 'A narrow strip of hair removal through the center of the chest.',
            price: '$20',
            time: '10 min',
          },
          {
            id: 'service-70',
            sourceIndex: 70,
            name: "Men's Full Chest",
            description: 'Hair removal across the chest area.',
            price: '$40',
            time: '20 min',
          },
          {
            id: 'service-71',
            sourceIndex: 71,
            name: 'Shoulders',
            description: 'Hair removal from the shoulder area.',
            price: '$20',
            time: '10 min',
          },
          {
            id: 'service-72',
            sourceIndex: 72,
            name: "Men's Upper Back",
            description: 'Hair removal from the upper back.',
            price: '$45',
            time: '15 min',
          },
          {
            id: 'service-73',
            sourceIndex: 73,
            name: "Men's Lower Back",
            description: 'Hair removal from the middle of the back to the waistline.',
            price: '$45',
            time: '15 min',
          },
          {
            id: 'service-74',
            sourceIndex: 74,
            name: "Men's Full Back",
            description: 'Hair removal across the upper, middle and lower back.',
            price: '$80',
            time: '30 min',
          },
          {
            id: 'service-75',
            sourceIndex: 75,
            name: "Men's Stomach Strip",
            description: 'A narrow strip of hair removal on the stomach.',
            price: '$15',
            time: '10 min',
          },
          {
            id: 'service-76',
            sourceIndex: 76,
            name: "Men's Full Stomach",
            description: 'Hair removal from below the chest to the lower abdomen.',
            price: '$55',
            time: '20 min',
          },
          {
            id: 'service-77',
            sourceIndex: 77,
            name: "Men's Half Arms",
            description: 'Your choice of upper or lower arms, including the elbows.',
            price: '$50',
            time: '20 min',
          },
          {
            id: 'service-78',
            sourceIndex: 78,
            name: "Men's Full Arms",
            description:
              'Hair removal from the upper and lower arms, including elbows and hands.',
            price: '$80',
            time: '30 min',
          },
          {
            id: 'service-79',
            sourceIndex: 79,
            name: "Men's Under Arms",
            description: 'Hair removal from the underarm area.',
            price: '$20',
            time: '10 min',
          },
          {
            id: 'service-80',
            sourceIndex: 80,
            name: "Men's Upper Legs",
            description: 'Hair removal from the knees to the upper thighs.',
            price: '$70',
            time: '30 min',
          },
          {
            id: 'service-81',
            sourceIndex: 81,
            name: "Men's Lower Legs",
            description: 'Hair removal from the knees to the ankles.',
            price: '$70',
            time: '30 min',
          },
          {
            id: 'service-82',
            sourceIndex: 82,
            name: "Men's Full Legs",
            description: 'Hair removal from the upper thighs to the toes.',
            price: '$130',
            time: '45 min',
          },
          {
            id: 'service-94',
            sourceIndex: 94,
            name: 'Toes',
            description: 'Hair removal from the toes.',
            price: '$10',
            time: '10 min',
          },
          {
            id: 'service-95',
            sourceIndex: 95,
            name: 'Hands',
            description: 'Hair removal from the hands.',
            price: '$15',
            time: '10 min',
          },
        ],
      },
      {
        title: 'Face & brows',
        caption: 'Men’s waxing: Face & brows',
        firstColLabel: 'Service',
        thirdColLabel: 'Time',
        items: [
          {
            id: 'service-83',
            sourceIndex: 83,
            name: 'Full Face',
            description:
              'Includes brows, upper lip, lower lip, chin, cheeks and sideburns.',
            price: '$55',
            time: '30 min',
          },
          {
            id: 'service-84',
            sourceIndex: 84,
            name: 'The Gentleman’s Detail',
            description: 'Eyebrows, nose and ears.',
            price: '$30',
            time: '15 min',
          },
          {
            id: 'service-85',
            sourceIndex: 85,
            name: 'Eyebrows',
            description: 'Brow shaping with waxing, trimming and tweezing as needed.',
            price: '$15',
            time: '10 min',
          },
          {
            id: 'service-86',
            sourceIndex: 86,
            name: 'Nose',
            description: 'Nose hair grooming.',
            price: '$10',
            time: '10 min',
          },
          {
            id: 'service-87',
            sourceIndex: 87,
            name: 'Upper Lip',
            description: 'Hair removal above the upper lip.',
            price: '$10',
            time: '10 min',
          },
          {
            id: 'service-88',
            sourceIndex: 88,
            name: 'Lower Lip',
            description: 'Hair removal below the lower lip.',
            price: '$10',
            time: '10 min',
          },
          {
            id: 'service-89',
            sourceIndex: 89,
            name: 'Side Burn',
            description: 'Hair removal from the sideburn area.',
            price: '$10',
            time: '10 min',
          },
          {
            id: 'service-90',
            sourceIndex: 90,
            name: 'Cheeks',
            description: 'Hair removal from the cheeks.',
            price: '$10',
            time: '10 min',
          },
          {
            id: 'service-91',
            sourceIndex: 91,
            name: 'Chin',
            description: 'Hair removal from the chin and just below the jawline.',
            price: '$10',
            time: '10 min',
          },
          {
            id: 'service-92',
            sourceIndex: 92,
            name: 'Ears',
            description: 'Hair removal along the inner and outer edges of the ears.',
            price: '$12',
            time: '10 min',
          },
          {
            id: 'service-93',
            sourceIndex: 93,
            name: 'Neck',
            description: 'Hair removal from the neck area.',
            price: '$15',
            time: '10 min',
          },
        ],
      },
      {
        title: 'Bikini skin treatments',
        caption: 'Men’s waxing: Bikini skin treatments',
        firstColLabel: 'Service',
        thirdColLabel: 'Time',
        items: [
          {
            id: 'service-64',
            sourceIndex: 64,
            name: "Men's Bikini Line Detox",
            description:
              'Bikini line cleansing, exfoliation and soothing care. Schedule 3 days before or after waxing.',
            price: '$100',
            time: '45 min',
          },
          {
            id: 'service-65',
            sourceIndex: 65,
            name: 'Intimate Pore Detox',
            description: 'Steam and extractions for the male bikini line.',
            price: '$40',
            time: '20 min',
          },
        ],
      },
    ],
  },
  {
    id: 'aftercare',
    heading: (
      <>
        Take home <em>aftercare.</em>
      </>
    ),
    intro:
      'The aftercare options listed with both waxing menus, gathered here for easy browsing. Times below are the appointment lengths shown in GlossGenius.',
    groups: [
      {
        caption: 'Take home aftercare products',
        firstColLabel: 'Product',
        thirdColLabel: 'Listed time',
        items: [
          {
            id: 'aftercare-0',
            name: 'Roller Rescue Soothing Serum',
            price: '$30',
            time: '10 min',
          },
          {
            id: 'aftercare-1',
            name: 'Bush Balm Scrub',
            price: '$30',
            time: '10 min',
          },
          {
            id: 'aftercare-2',
            name: 'Bush Balm Ingrown Hair Oil',
            price: '$25',
            time: '10 min',
          },
          {
            id: 'aftercare-3',
            name: 'After Dark Brightening Gel',
            price: '$35',
            time: '15 min',
          },
          {
            id: 'aftercare-4',
            name: 'Intimate Wipes (20 ct)',
            price: '$15',
            time: '10 min',
          },
          {
            id: 'aftercare-5',
            name: 'Ingrown Hair Oil (travel size)',
            price: '$10',
            time: '10 min',
          },
        ],
      },
    ],
  },
];

const FILTER_OPTIONS = [
  { id: 'all', label: 'All services' },
  { id: 'women', label: 'Women' },
  { id: 'men', label: 'Men' },
  { id: 'aftercare', label: 'Aftercare' },
] as const;

type FilterCategory = (typeof FILTER_OPTIONS)[number]['id'];

function matchesQuery(item: MenuItem, query: string) {
  if (!query) return true;
  const text = `${item.name}${item.description ?? ''}${item.price}${item.time}`.toLocaleLowerCase();
  return text.includes(query);
}

export default function ServicesMenu() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('all');
  const [searchValue, setSearchValue] = useState('');

  const query = searchValue.trim().toLocaleLowerCase();

  let totalVisible = 0;
  const filteredCategories = MENU_CATEGORIES.map((category) => {
    const categoryMatches = selectedCategory === 'all' || category.id === selectedCategory;
    let categoryCount = 0;

    const groups = category.groups.map((group) => {
      const items = group.items.map((item) => {
        const visible = categoryMatches && matchesQuery(item, query);
        if (visible) categoryCount++;
        return { ...item, visible };
      });
      return {
        ...group,
        items,
        visible: items.some((i) => i.visible),
      };
    });

    totalVisible += categoryCount;

    return {
      ...category,
      groups,
      visible: categoryCount > 0,
    };
  });

  return (
    <>
      <section className="menu-hero section-pad">
        <div className="wrap">
          <p className="eyebrow">Your wax, your way</p>
          <h1>
            Services <em>&amp; prices.</em>
          </h1>
          <p className="menu-intro">
            Explore women’s and men’s waxing in our private Sugar Land studio. From 15 minute
            women’s Brazilians to full body waxing and brows, find the service that fits your
            routine.
          </p>
          <p className="menu-intro">
            Browse the complete menu below, then use <strong>Book Now</strong> to choose your
            appointment through GlossGenius.
          </p>
          <p className="small-note">
            Prices and appointment lengths checked November 22, 2026. Deposits and current
            availability are shown during booking. All prices are in USD.
          </p>
          <div className="menu-tools">
            <label htmlFor="menu-search">
              Find a service
              <input
                type="search"
                id="menu-search"
                placeholder="Try Brazilian, legs or brows"
                autoComplete="off"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </label>
            <div className="menu-filters" role="group" aria-label="Filter services">
              {FILTER_OPTIONS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  data-category={filter.id}
                  aria-pressed={selectedCategory === filter.id}
                  onClick={() => setSelectedCategory(filter.id)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
            <p id="menu-results" role="status" aria-live="polite">
              {`${totalVisible} ${totalVisible === 1 ? 'option' : 'options'} shown`}
            </p>
          </div>
        </div>
      </section>

      <div className="wrap menu-content">
        <p id="menu-empty" hidden={totalVisible !== 0}>
          No matching services. Try another search or choose All services.
        </p>

        {filteredCategories.map((category) => (
          <section
            key={category.id}
            className="menu-category"
            id={category.id}
            data-category={category.id}
            hidden={!category.visible}
          >
            <h2>{category.heading}</h2>
            {category.intro ? <p>{category.intro}</p> : null}
            {category.groups.map((group, groupIndex) => (
              <section
                key={group.title ?? groupIndex}
                className="menu-group"
                hidden={!group.visible}
              >
                {group.title ? <h3>{group.title}</h3> : null}
                <table className="menu-table">
                  <caption className="visually-hidden">{group.caption}</caption>
                  <thead>
                    <tr>
                      <th scope="col">{group.firstColLabel}</th>
                      <th scope="col">Price</th>
                      <th scope="col">{group.thirdColLabel}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.items.map((item) => (
                      <tr
                        key={item.id}
                        className="menu-item"
                        id={item.id}
                        data-source-index={item.sourceIndex}
                        hidden={!item.visible}
                      >
                        <th scope="row">
                          <span className="menu-name">{item.name}</span>
                          {item.description ? (
                            <span className="menu-description">{item.description}</span>
                          ) : null}
                        </th>
                        <td>{item.price}</td>
                        <td>{item.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            ))}
          </section>
        ))}

        <section className="menu-help">
          <h2>
            New to <em>Brazilian waxing?</em>
          </h2>
          <p>Read about coverage, preparation and aftercare before your visit.</p>
          <div className="menu-jumps">
            <a href="/brazilian-wax-sugar-land">Women’s Brazilian guide</a>
            <a href="/mens-brazilian-wax-sugar-land">Men’s Brazilian guide</a>
          </div>
        </section>
      </div>
    </>
  );
}
