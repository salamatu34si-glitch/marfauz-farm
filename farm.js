// Marfauz Farm website

console.log("Welcome to Marfauz Farm!");

// Update this with your real WhatsApp number.
// Use country code 234 and omit the first zero.
const FARM_WHATSAPP_NUMBER = "2348032640384";

const whatsappLink = document.getElementById("whatsapp-link");

if (whatsappLink) {
    whatsappLink.href =
        `https://wa.me/${FARM_WHATSAPP_NUMBER}?text=${encodeURIComponent(
            "Hello Marfauz Farm, I would like to make an enquiry about your products."
        )}`;
}
