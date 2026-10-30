// category لازم يكون واحد من: boxes, men, women, unisex (حروف صغيرة)
// badge و oldPrice و description اختياريين: امسحهم لو مش محتاجهم
// id لازم يكون مختلف لكل منتج

const products = [
  {
    id: 1,
    name: "WHITE REGENT DIAMOND",
    category: "unisex",
    price: 1750,
    oldPrice: 2200,
    image: "img/product1.jpg",
    badge: "New",
    description: `Notes:<br>
                Top:  Fig, Cardamom, Tea, Sandalwood<br>
                Heart: Iris, Vetiver Herbs<br>
                Base:  Tonka Bean, Patchouli, Vanilla<br>
                Men / Women : UNISEX<br>
                SIZE : 150 ML `,
  },
  {
    id: 2,
    name: "ARROGATE PINK",
    category: "women",
    price: 2100,
    oldPrice: 2450,
    image: "img/product2.jpg",
    description: `ASSAF<br>
                Top Notes:      <br>
                Neroli, Orange Blossom, Almond<br>

                Heart Notes:<br>
                Jasmine, Apricot, Violet<br>

                Base Notes:<br>
                Musk, Jasmine, Sandalwood<br>
                Men / Women : WOMEN<br>
                SIZE : 200 ML `,                                                                    
  },
  {
    id: 3,
    name: "TOBACCO COLLECTION",
    category: "boxes",
    price: 3700,
    oldPrice: 4000,
    image: "img/product3.jpg",
    description: `For tobacco lovers, this  9 PCS collection is designed to captivate your senses with every whiff! Nine unique fragrances inspired by the finest tobacco from around the world, carefully curated by IBRAQ in an elegant box that matches your refined taste.
<br>


The collection includes:<br>

• Mexican Tobacco<br>

• Jamaican Tobacco<br>

• Cuban Tobacco<br>

• Dominican Tobacco<br>

• Greek Tobacco<br>

• Spanish Tobacco<br>

• Arabian Tobacco<br>

• French Tobacco<br>

• Brazilian Tobacco `,
  },
  {
    id: 4,
    name: "ASAD",
    category: "men",
    price: 1050,
    oldPrice: 1200,
    image: "img/product4.jpg",
    description: `Notes:<br>
    Top: Black Pepper, Pineapple, Tobacco<br>
    Heart: Coffee, Iris, Patchouli<br>
    Base: Amber, Vanilla, Dry Woods, Benzoin, Labdanum<br>
    Shop for Men / Women : MEN<br>
    SIZE :  100 ML <br>
    Lattafa Asad Is A Vanilla Fragrance That Opens With Signature Fragrance With Unique Notes. The Fragrance Has Best Answer To The Other Clones And The Perfume Is For Men `
  },
  {
    id: 5,
    name: "BLACK CARBON DIAMOND",
    category: "unisex",
    price: 1750,
    oldPrice: 2200,
    image: "img/product5.jpg",
    badge: "New",
    description: `notes:<br>
    Top:   Bergamot<br>
    Heart: Rose, Apple, Patchouli<br>
    Base:  Sandalwood, Musk, Frankincense,Oud <br>
    Men / Women : UNISEX<br>
    SIZE : 150 ML
     `
    
  },
  {
    id: 6,
    name: "BLACK DIAMOND INCENSE",
    category: "men",
    price: 1750,
    oldPrice: 2200,
    image: "img/product6.jpg",
    badge: "New",
    description: `Notes:<br>
    Top:  Aquatic Notes, Birch, Black Currant<br>
    Heart: Incense, Sandalwood, Vanilla<br>
    Base:  Amber, Leather, Smoke, Oud<br>
    Men / Women : UNISEX <br>
    SIZE : 150 ML `
  },
  {
    id: 7,
    name: "BLUE DIAMOND AQUA",
    category: "unisex",
    price: 1750,
    oldPrice: 2200,
    image: "img/product7.jpg",
    badge: "New",
    description: `RAGRANCE NOTES<br>

Top Notes:<br>
• Bergamot<br>
• Sea Notes<br>
• Saffron<br>

Middle Notes:<br>
• Rosemary<br>
• Ylang-Ylang<br>
• Citrus<br>

Base Notes:<br>
• Incense<br>
• Musk<br>
• Patchouli <br>

Men / Women : UNISEX  <br>
SIZE : 150ML

`
  },
  {
    id: 8,
    name: "NUDE CORAL DIAMOND",
    category: "unisex",
    price: 1750,
    oldPrice: 2200,
    image: "img/product8.jpg",
    badge: "New"
  },
  {
    id: 9,
    name: "ARROGATE LIPSTICK",
    category: "women",
    price: 2100,
    oldPrice: 2450,
    image: "img/product9.jpg",
    badge: "New"
  },
  {
    id: 10,
    name: "MAROON DIAMOND COLLECTION",
    category: "boxes",
    price: 3300,
    oldPrice: 3800,
    image: "img/product10.jpg",
    badge: "New"
  },
  {
    id: 11,
    name: "YARA",
    category: "women",
    price: 1050,
    oldPrice: 1350,
    image: "img/product11.jpg",
    badge: "New"
  },
  {
    id: 12,
    name: "9PM NIGHT OUT",
    category: "unisex",
    price: 1950,
    oldPrice: 2200,
    image: "img/product12.jpg",
    badge: "New"
  },
  {
    id: 13,
    name: "THE FRANKEL COLLECTION",
    category: "boxes",
    price: 2700,
    oldPrice: 3200,
    image: "img/product13.jpg",
    badge: "New"
  },
  {
    id: 14,
    name: "ASSAF LADY COLLECTION",
    category: "boxes",
    price: 2700,
    oldPrice: 3200,
    image: "img/product14.jpg",
    badge: "New"
  },
  {
    id: 15,
    name: "PINK DIAMOND SAKURA",
    category: "women",
    price: 1750,
    oldPrice: 2200,
    image: "img/product15.jpg",
    badge: "New"
  }
  // كمّل باقي منتجاتك بنفس الشكل (ولا تنسى الفاصلة بعد المنتج اللي قبله)
];