export function getProduct(productId){
    let matchingProduct;
    products.forEach((product) => {
        if (product.id === productId) {
            matchingProduct = product;
        }
    });

    return matchingProduct;
}


export const products=[{
    id:'0x5D8A3F10B2C9E47A',
    image:'./images/products/chocolate-strawberry-nice-cream-beauty.jpg',
    name:'Chocolate-Strawberry Nice Cream',
    rating:{
        stars:4.5,
        count:87
    },
    Rsprice:1090,
},
{
    id:'0x1234ABCD5678EF90',
    image:'./images/products/easy-chocolate-molten-cakes.jpg',
    name:'Easy Desserts | Good Food',
    rating:{
        stars:4,
        count:127
    },
    Rsprice:2095,
},
{
    id:'0xDEADBEEFCAFED00D',
    image:'images/products/Chocolate-Delight.jpg',
    name:'Chocolate Delight',
    rating:{
        stars:4.5,
        count:56
    },
    Rsprice:7900,
},
{
    id:'0x9F8E7D6C5B4A3928',
    image:'images/products/cream-pie.jpg',
    name:'Desserts Delicious Food',
    rating:{
        stars:5,
        count:2197
    },
    Rsprice:1899,
},
{
    id:'0x7B9C1D3E5F7A9B1C',
    image:'images/products/fwcooks-grilled-lobster-tails-with-pasta-recipe.jpg',
    name:'Special Occasion Dinner Recipes That Are Chef-Approved',
    rating:{
          stars:4.5,
        count:175
    },
    Rsprice:1966,
},
{
    id:'0xFEDCBA9876543210',
    image:'images/products/Vegetable-curry.webp',
    name:' Vegetable curry',
    rating:{
        stars:4.5,
        count:317
    },
    Rsprice:2400,
},
{
    id:'0x8E2B4C6A0D9F1E35',
    image:'images/products/Aloo-gobi-recipe.webp',
    name:'2. Aloo gobi',
    rating:{
        stars:4.5,
        count:144
    },
    Rsprice:3599,
},
{
    id:'0xA1B2C3D4E5F60718',
    image:'images/products/TOFU-Tikka-Masala.webp',
    name:' Tofu tikka masala',
    rating:{
        stars:4.5,
        count:305
    },
    Rsprice:2899,
},
{
    id:'0x2A4C6E80B2D4F6A8',
    image:'images/products/Chana-Saag.webp',
    name:'Chana saag',
    rating:{
        stars:4,
        count:89
    },
    Rsprice:3390,
},
{
    id:'0x13579BDF02468ACE',
    image:'images/products/Chickpea-Curry.webp',
    name:' Chickpea curry',
    rating:{
        stars:4.5,
        count:235
    },
    Rsprice:2070,
},
{
    id:'0xC9B8A7D6E5F43210',
    image:'images/products/Chana-masala.webp',
    name:'Chana masala',
    rating:{
        stars:4.5,
        count:30
    },
    Rsprice:1560,
},
{
    id:'0x5F4E3D2C1B0A9876',
    image:'images/products/Potato-frittata.webp',
    name:'  Potato frittata',
    rating:{
        stars:4.5,
        count:562
    },
    Rsprice:2499,
},
{
    id:'0x0A1B2C3D4E5F6789',
    image:'images/products/Naan-bread-with-oil.webp',
    name:'Naan bread',
    rating:{
        stars:4.5,
        count:232
    },
    Rsprice:4599,
},

{
    id:'0x6D5E4F3C2B1A0987',
    image:'images/products/dal-chawal.jpg',
    name:'Dhaba Style Dal Chawal Recipe ❤️ | Mix Dal Fry With Zeera Rice',
    rating:{
        stars:5,
        count:485
    },
    Rsprice:3074,
},
{
    id:'0x718293A4B5C6D7E8',
    image:'images/products/misal-pav.jpg',
    name:'Misal pav ',
    rating:{
        stars:4,
        count:99
    },
    Rsprice:2374,
},
{
    id:'0x9A8B7C6D5E4F3210',
    image:'images/products/Rameshwaram_Cafe_Dosa.jpg',
    name:'Masala Dosa',
    rating:{
        stars:4,
        count:215
    },
    Rsprice:2200,
},
{
    id:'0xE1D2C3B4A5968770',
    image:'images/products/medu-vada.jpg',
    name:'Medu vada masala',
    rating:{
        stars:4.5,
        count:52
    },
    Rsprice:1799,
},
{
    id:'0x4F5E6D7C8B9A0123',
    image:'images/products/Vegetable-Dum-Biryani.jpg',
    name:'Vegetable Dum Biryani',
    rating:{
        stars:4.5,
        count:2465
    },
    Rsprice:1374,
},
{
    id:'0x1A2B3C4D5E6F7081',
    image:'images/products/Chole-kulche.jpg',
    name:'Chole kulche ',
    rating:{
        stars:4.5,
        count:119
    },
    Rsprice:1250,
},
{
    id:'0x8978675645342312',
    image:'images/products/Soyabean-Chilli.webp',
    name:'Soyabean-Chilli',
    rating:{
        stars:4,
        count:326
    },
    Rsprice:2549,
},
{
    id:'0xACBDCEDFE0F1F2F3',
    image:'images/products/SchezwanFriedRice.webp',
    name:'Schezwan Fried Rice',
    rating:{
        stars:4.5,
        count:2566
    },
    Rsprice:1599,
},
{
    id:'0xACBDCEDFE0F1F2F3',
    image:'images/products/shabadana-vada.jpg',
    name:'shabadana-vada',
    rating:{
        stars:5.0,
        count:2566
    },
    Rsprice:30,
},
{
    id:'0xACBDCEDFE0F1F2F3',
    image:'images/products/red-sauce-pasta.jpg',
    name:'Red Sauce Pasta',
    rating:{
        stars:5.0,
        count:2566
    },
    Rsprice:30,
},
{
    id:'0xACBDCEDFE0F1F2F3',
    image:'images/products/Chilli-Paneer-scaled.webp',
    name:'Chilli Paneer',
    rating:{
        stars:5.0,
        count:2566
    },
    Rsprice:30,
}

];


