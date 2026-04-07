



class Cart {
    cartItem;
    localStorageKey;

    constructor(localStorageKey){
        this.localStorageKey= localStorageKey;
        this.loadFromStorage();
        
    }


    
    loadFromStorage=function(){
        this.cartItems = JSON.parse(localStorage.getItem(this.localStorageKey));
        
        if (!this.cartItems) {
            this.cartItems = [
                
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
            };
            
            
            
            saveToStorage() {
                
                localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
                
            };
            
            
            
            
            addToCart=function(productId) {
                let matchingitem;
                
                this.cartItems.forEach((cartItem) => {
                    if (productId === cartItem.productId)
                        matchingitem = cartItem;
                });
                
                if (matchingitem) {
                    matchingitem.quantity += 1;
                }else{
                    this.cartItems.push({
                        productId: productId,
                                quantity: 1,
                                deliveryOptionID: '1'
                            });
                        }
                        
                        
                        this.saveToStorage();
                    };

                    removeFromCart(productId) {

                        const newCart = [];
                        
                        this.cartItems.forEach((cartItem) => {
                            
                            if (cartItem.productId !== productId) {
                                
                                newCart.push(cartItem);

                            }
                        });
                            this.cartItems=newCart;
                            this.saveToStorage();
                            
                        };
                        
                        
                        updateDeliveryOption(productId, deliveryOptionID) {
                            
                            let matchingitem;
                            this.cartItems.forEach((cartItem) => {
                                if (productId === cartItem.productId)
                                    matchingitem = cartItem;
                            });
                            
                            
                            matchingitem.deliveryOptionID=deliveryOptionID;
                            this.saveToStorage();
                        };
                        
                        
                        
                        checkinfo(){
                            let productcheck='';
                            let cartcheck='';
                            products.forEach(product => {
                                productcheck=product
                            });  
                            console.log('product cart:')
                                console.log(productcheck);
                                
                                this.cartItems.forEach(item => {
                                cartcheck=item;
                                });  
                                console.log(' cart:')
                                console.log(cartcheck);
    
                            }
                            
                            
                            
    };


    
    const cart = new Cart('cart-oops');
    const businessCart = new Cart('bussiness-cart');
    console.log(cart);
    console.log(businessCart);

    


    console.log(businessCart instanceof Cart);