// delivery.js - Calculates delivery fee and free-delivery status for an order.
// Rules: Free delivery for members or orders >= 50; otherwise 3 + 0.5 per km.
// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;
// calculation
const baseFee = 3;
const perKmFee = 0.5;
const calculatedFee = baseFee + distanceKm * perKmFee;
// decision
let isFreeDelivery = false;
let deliveryFee = calculatedFee;
if (isMember || orderTotal >= 50) {
  isFreeDelivery = true;
  deliveryFee = 0;
}
// result
const statusText = isFreeDelivery ? "უფასო მიტანა" : "ფასიანი მიტანა";
console.log(
  `შეკვეთა (${orderTotal}, ${distanceKm} კმ, წევრი: ${isMember}): ${statusText}, საფასური: ${deliveryFee}`
);