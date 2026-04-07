import {cart} from '../../data/cart.js'
import { getProduct } from '../../data/product-data.js';
import { getDeliveryOption } from '../../data/deliveryOptions.js';
import { formatCurrency } from '../utils/money.js';


export function renderPaymentSummary(){

    let productRsPrice=0;
    let shippingRsPrice=0

    cart.forEach(cartItem => {
        const product =getProduct(cartItem.productId);
        productRsPrice += product.Rsprice * cartItem.quantity ;

        const deliveryOptions=getDeliveryOption(cartItem.deliveryOptionID);
        shippingRsPrice+=deliveryOptions.priceCents;
    });


    const totalBeforeTaxCents=productRsPrice+shippingRsPrice;
    const taxCents =totalBeforeTaxCents * 0.1;
    const totalCents=totalBeforeTaxCents +taxCents;


     const paymentSummaryHTML= `
        <div class="js-payment-info js-payment-summary">
                    <div class="payment-summary-button">
                        Order Summary:
                    </div>
                    <div class="payment-summary-row">
                        <div>Item(1):</div>
                        <div class="payment-summary-money">
                            $${formatCurrency(productRsPrice)}
                        </div>
                    </div>

                    <div class="payment-summary-row">
                        <div>Shipping and handeling:</div>
                        <div class="payment-summary-money mix">
                            $${formatCurrency(shippingRsPrice)}
                        </div>
                    </div>

                    <div class="payment-summary-row subTotal-row">
                        <div>Total before Tax:</div>
                        <div class="payment-summary-money">
                            $${formatCurrency(totalBeforeTaxCents)}
                        </div>
                    </div>

                    <div class="payment-summary-row mix">
                        <div>Estimate tax (10%):</div>
                        <div class="payment-summary-money">
                            $${formatCurrency(taxCents)}
                        </div>
                    </div>

                    <div class="payment-summary-row orderx ">
                        <div class="order-total">Order total :</div>
                        <div class="payment-summary-money ">
                            $${formatCurrency(totalCents)}
                        </div>
                    </div>

                <div class="js-payment-button-container">
                   <div class="js-paypal-button-container">
                   </div>
                    <a href="order.html">
                   <button class="js-place-order-button">
                       Place order
                   </button>
                   </a>
               </div>
    `;
    document.querySelector('.js-payment-summary').innerHTML =paymentSummaryHTML;
}
