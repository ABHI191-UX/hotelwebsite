export const deliveryOptions=[
    {
        id: '1',
        deliveryHour: 1.30,
        priceCents: 0,

    },
     {
        id: '2',
        deliveryHour: 1,
        priceCents: 499,

    },
     {
        id: '3',
        deliveryHour: -0.30,
        priceCents: 999,

    }
]
export function getDeliveryOption(deliveryOptionID){
        let deliveryOption;
    
    deliveryOptions.forEach((option)=>{
        if(option.id===deliveryOptionID){
            deliveryOption=option;
        }
    })
    return deliveryOption || deliveryOption[0];

}