
// src/data.js
export const mockUsers = [
  {
    id: 1,
    email: 'admin@bookshop.com',
    password: 'password', // ← բեքենդը կհեշի
    user_type: 'admin'
  },
  {
    id: 2,
    email: 'user@bookshop.com',
    password: 'password123',
    user_type: 'customer' // ← ոչ 'regular'
  }
];

export const mockCategories = [
  { id: 1, name: 'Ֆանտաստիկա' },
  { id: 2, name: 'Դասական' },
  { id: 3, name: 'Դետեկտիվ' },
  { id: 4, name: 'Մանկական' }
];

export const mockBooks = [
  {
    book_id: 1,
    title: "Փոքրիկ Իշխանը",
    author: "Անտուան դը Սենտ-Էքզյուպերի",
    price: 35,
    description: "«Փոքրիկ իշխանը» աշխարհի ամենաշատ թարգմանված գրքերից է, որն իր մեջ պարունակում է կյանքի, սիրո, կորստի և մարդկային հարաբերությունների մասին խորը իմաստներ։",
    category_id: 4,
    image_url: '/images/prince.jpg',
    stock_quantity: 15
  },
  {
    book_id: 2,
    title: "Հիսունականների Տան Պատմությունը",
    author: "Գաբրիել Գարսիա Մարկես",
    price: 68,
    description: "Մարկեսի այս վեպը համարվում է 20-րդ դարի համաշխարհային գրականության ամենանշանավոր ստեղծագործություններից մեկը, որը ներկայացնում է Բուենդիա ընտանիքի վեց սերունդների ճակատագիրը։",
    category_id: 2,
    image_url: '/images/solitude.jpg',
    stock_quantity: 5
  },
  {
    book_id: 3,
    title: "Շերլոկ Հոլմսի Արկածները",
    author: "Արթուր Կոնան Դոյլ",
    price: 42,
    description: "Հանճարեղ հետախույզ Շերլոկ Հոլմսի պատմությունները, որոնք հրատարակվել են 19-րդ դարի վերջին, մինչ օրս մնում են ամենասիրվածներից դետեկտիվ ժանրում։",
    category_id: 3,
    image_url: '/images/holmes.jpg',
    stock_quantity: 22
  },
  {
    book_id: 4,
    title: "Աղիքները",
    author: "Ֆրենկ Հերբերթ",
    price: 75,
    description: "Գիտաֆանտաստիկայի դասական այս վեպը պատմում է Արակիս մոլորակի, դրա ռեսուրսների և դրանց համար մղվող պայքարի մասին։",
    category_id: 1,
    image_url: '/images/dune.jpg',
    stock_quantity: 8
  },

];