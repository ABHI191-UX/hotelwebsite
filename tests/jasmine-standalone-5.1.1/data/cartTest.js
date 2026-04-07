import { addToCart,cart,loadFromStorage } from "../../../data/cart.js";

describe('test Suite:Add To Cart',()=>{
    it('Adds an existing product to an cart',()=>{
        spyOn(localStorage, 'setItem');
        spyOn(localStorage, 'getItem').and.callFake(()=>{
            return JSON.stringify([{
                productId:'0x5D8A3F10B2C9E47A',
                quantity:1,
                deliveryOptionID:'1'
            }])
    
            
        });
        console.log(localStorage.getItem('cart'));
       loadFromStorage();

        addToCart('0x5D8A3F10B2C9E47A');
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual('0x5D8A3F10B2C9E47A');
        expect(cart[0].quantity).toEqual(2);

    })
    it('add a new product to a cart',()=>{

        spyOn(localStorage, 'setItem');

        spyOn(localStorage, 'getItem').and.callFake(()=>{
            return JSON.stringify([]);
        });
       loadFromStorage();


        addToCart('0x5D8A3F10B2C9E47A');

        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual('0x5D8A3F10B2C9E47A');
        expect(cart[0].quantity).toEqual(1);
    })
})



// import { addToCart, cart } from "../../../data/cart.js";

// describe('Test Suite: Add To Cart', () => {
    
//     // This runs before every single "it" block
//     beforeEach(() => {
//         // Mock localStorage so it doesn't affect real data
//         spyOn(Storage.prototype, 'setItem');
        
//         // Reset the cart array manually if it's a shared reference
//         // Note: Ideally, your cart.js should have a function to reset the cart for testing
//         cart.length = 0; 
//     });

//     it('adds a new product to the cart', () => {
//         addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        
//         expect(cart.length).toEqual(1);
//         expect(localStorage.setItem).toHaveBeenCalledTimes(1);
//         expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
//         expect(cart[0].quantity).toEqual(1);
//     });

//     it('adds an existing product to the cart', () => {
//         // Add an initial product
//         addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
//         // Add the same product again
//         addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');

//         expect(cart.length).toEqual(1); // Should still be 1 item type
//         expect(cart[0].quantity).toEqual(2); // But quantity should increase
//     });
// });