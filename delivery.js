// delivery.js - მიტანის საფასურის კალკულატორი
// Rules: წევრებისთვის ან 50+ ლარიან შეკვეთებზე მიტანა უფასოა.
// სხვა შემთხვევაში ფასია: 3 ლარი + 0.5 ლარი ყოველ კილომეტრზე.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const standardFee = 3 + distanceKm * 0.5;
let deliveryFee;
let statusMessage;

// decision
if (isMember || orderTotal >= 50) {
    deliveryFee = 0;
    statusMessage = "უფასო მიწოდება";
} else {
    deliveryFee = standardFee;
    statusMessage = `ფასიანი მიტანა (${deliveryFee} ლარი)`;
}

const finalTotal = orderTotal + deliveryFee;

// result
console.log(`შეკვეთა: ${orderTotal} ლარი | მანძილი: ${distanceKm} კმ | სტატუსი: ${statusMessage} | სულ გადასახდელი: ${finalTotal} ლარი`);