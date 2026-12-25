
 // ეს პროგრამა ითვლის მიტანის მომსახურების საფასურს 
 // 50 ლარზე მეტს თუ შეიძენს მომხმარებელი ,მიტანა უფასოა
 // ისე მიტანის საფასურია სამ ლარს დამატებული 0.5 ყოველ კილომეტრზე


const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

let deliveryFee = 3 + (0.5 * distanceKm);


if (isMember == true) {
    deliveryFee = 0;
} else if (orderTotal >= 50) {
    deliveryFee = 0;
} else {
    deliveryFee = 3 + (0.5 * distanceKm);
}


if (deliveryFee == 0) {
    console.log(`Your delivery is free!`);
} else {
    console.log(`Your delivery fee is ${deliveryFee} GEL.`);
}
