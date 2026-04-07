import { cart, checkinfo,updateDeliveryOption, removeFromCart } from '../../data/cart.js';
import { products,getProduct } from '../../data/product-data.js';
import { formatCurrency } from '../utils/money.js';
import { deliveryOptions, getDeliveryOption } from '../../data/deliveryOptions.js';
import { renderPaymentSummary } from './paymentSummary.js';
// import dayjs from 'https://unpkg.com'; // Ensure dayjs is imported

export function renderOrderSummary(){
let cartSummaryHTML = '';
cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    // Find the product details
   const matchingProduct=getProduct(productId)
    
    const deliveryOptionID=cartItem.deliveryOptionID;
    let deliveryOption =getDeliveryOption(deliveryOptionID);


    // const today = dayjs();
    // const deliveryDate = today.add((deliveryOption.deliveryHour), 'hour');
    // const dateString = deliveryDate.format('hh:mm ');

    const datastring=deliveryOption.deliveryHour;


    
    
    cartSummaryHTML += ` 
    <div class="js-cart-item cart-item-container
    js-cart-item-container 
    js-cart-item-container-${matchingProduct.id}">
    <div class="delivery-date">
    Delivery date: ${datastring} hours only
        </div>

        <div class="cart-item-details-grid">
            <img src="${matchingProduct.image}" class="product-image">
            <div class="cart-item-details">
            <div class="product-name">${matchingProduct.name}</div>
                <div class="product-price">$${formatCurrency(matchingProduct.Rsprice)}</div>
                <div class="product-quantity
                js-product-quantity-${matchingProduct.id}
                ">
                    Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                    <span class="update-quantity-link primary-link">Update</span>
                    <span class="delete-quantity-link 
                    js-delete-link
                    primary-link js-delete-link" data-product-id="${matchingProduct.id}">
                        Delete
                    </span>
                </div>
            </div>
            <div class="delivery-options">
            <div class="delivery-options-title">Choose a delivery option:</div>
                ${deliveryOptionsHTML(matchingProduct,cartItem)}
                </div>
                </div>
    </div>`;
});

function deliveryOptionsHTML(matchingProduct,cartItem) {
    let html = '';
    deliveryOptions.forEach(deliveryOption => {
        // const today = dayjs();
        // const deliveryDate = today.add(deliveryOption.deliveryHour, 'hour');
        // const dateString = deliveryDate.format('hh :mm');
        
        const priceString = deliveryOption.priceCents === 0
            ? 'FREE'
            : `$${formatCurrency(deliveryOption.priceCents)} `;



            const isChecked=deliveryOption.id === cartItem.deliveryOptionID;

        html += `
            <div class="delivery-option js-delivery-option-x js-delivery-option"
            data-product-id="${matchingProduct.id}"
            data-delivery-option-id="${deliveryOption.id}"
            >
            <input type="radio"
            ${isChecked?'checked':''}
                class="delivery-option-input" 
                name="delivery-option-${matchingProduct.id}">
                <div>
                <div class="delivery-option-date">${deliveryOption.deliveryHour} hour left</div>
                <div class="delivery-option-price">${priceString} Shipping</div>
                </div>
            </div>`;
        });
    return html;
}

document.querySelector('.js-cart-summary').innerHTML = cartSummaryHTML;

// Delete Logic
document.querySelectorAll('.js-delete-link').forEach((link) => {
    link.addEventListener('click', () => {
        const productId = link.dataset.productId;
        removeFromCart(productId);
        const container = document.querySelector(`.js-cart-item-container-${productId}`);
        container.remove();

        renderPaymentSummary();
        
    });
});

document.querySelectorAll('.js-delivery-option')
.forEach(element => {
            element.addEventListener('click',() =>{
                const {productId,deliveryOptionId}=element.dataset;
                updateDeliveryOption(productId,deliveryOptionId);
                renderOrderSummary();
                renderPaymentSummary();
            });
    });

}
