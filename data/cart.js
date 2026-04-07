import { products } from "./product-data.js";

export let cart ;


loadFromStorage();
export function loadFromStorage(){
  cart = JSON.parse(localStorage.getItem('cart'));

if (!cart) {
  cart = [

    {
      productId: '0x5D8A3F10B2C9E47A',
      quantity: 2,
      deliveryOptionID: '1',
    },
    {
      productId: '0x1234ABCD5678EF90',
      quantity: 1,
      deliveryOptionID: '2',
    },
    {
      productId: '0xDEADBEEFCAFED00D',
      quantity: 1,
      deliveryOptionID: '3',
    }
  ];

}
}



function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));

}


export function addToCart(productId) {
  let matchingitem;
  cart.forEach((cartItem) => {
    if (productId === cartItem.productId)
      matchingitem = cartItem;
  });

  if (matchingitem) {
    matchingitem.quantity += 1;
  } else {

    cart.push({
      productId: productId,
      quantity: 1,
      deliveryOptionID: '1'
    });
  }
  saveToStorage();
  //  UpdateCartQuantity1();

}





export function removeFromCart(productId) {

  const newCart = [];

  cart.forEach((cartItem) => {

    if (cartItem.productId !== productId) {

      newCart.push(cartItem);

    }
  });
  cart = newCart;
  saveToStorage();
  //  UpdateCartQuantity1();


}

export function updateDeliveryOption(productId, deliveryOptionID) {
  
   let matchingitem;
  cart.forEach((cartItem) => {
    if (productId === cartItem.productId)
      matchingitem = cartItem;
  });


  matchingitem.deliveryOptionID=deliveryOptionID;
  saveToStorage();
}


export function checkinfo(){
    let productcheck='';
    let cartcheck='';
    products.forEach(product => {
       productcheck=product
    });  
    console.log('product cart:')
    console.log(productcheck);

     cart.forEach(item => {
       cartcheck=item;
    });  
     console.log(' cart:')
    console.log(cartcheck);
    
}