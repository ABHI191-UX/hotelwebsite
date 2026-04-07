import {cart ,addToCart} from '../data/cart.js';
import { products } from '../data/product-data.js';
var productHTML=''

products.forEach((product)=>{
    productHTML+=`
    <div class="product-container ">
    <div class="product-image-main">
    <img class="min product-image" src="${product.image}">
    </div>
                <div class="product-name text-align"> 
                ${product.name}
                </div>
                

                <div class="product-rating-container">
                    <div class="product-rating-star">
                        <img class="img-star" src="./images/ratings/rating-${(product.rating.stars)*10}.png" alt="">
                        <span id="rating">${product.rating.count}</span>
                        </div>
                        </div>
                <div class="product-quantatity-container">
                    <p class="price">$${(product.Rsprice/100).toFixed(2)}</p>
                    <label class="quantity" for="quantity"></label>
                    <select id="quantity" name="quantity">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="10">10</option>
                    </select>
                    
                    </div>
                    <div class="space"></div>
                    <div class="product-add-to-cart">
                    <button class="Add-to-Cart  js-add-to-cart" data-product-name="${product.name}"
                    data-product-id="${product.id}" >Add to Cart</button>
                    </div>
                    <div class="space"></div>
                    
                </div>
                    `;
                    
             });
                // This is use show product chamber on homepage
                    document.querySelector('.js-products-grid').innerHTML=productHTML;


            document.querySelectorAll('.js-add-to-cart')
                .forEach((button)=>{
                        button.addEventListener('click',()=>{

                            const productId= button.dataset.productId;

                          addToCart(productId);
                          UpdateCartQuantity();

                        })
             });

                    UpdateCartQuantity();
                    function UpdateCartQuantity(){
                        let cartQuantity=0;
                            cart.forEach(item => {
                                cartQuantity+=item.quantity
                            });
                            document.querySelector('.js-cart-quantity')
                            .innerHTML= cartQuantity;
                            
                    }
                  

            

