import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translation resources
const resources = {
  en: {
    translation: {
      // Auth
      "welcome": "Welcome to AyurChain",
      "tagline": "Blockchain-powered Ayurvedic herb traceability",
      "selectRole": "Select Your Role",
      "farmer": "Farmer",
      "customer": "Customer",
      "login": "Login",
      "register": "Register",
      "email": "Email",
      "password": "Password",
      "name": "Name",
      "phone": "Phone",
      "farmLocation": "Farm Location",
      "shippingAddress": "Shipping Address",
      "uploadID": "Upload ID/License",
      
      // Navigation
      "dashboard": "Dashboard",
      "scanQR": "Scan QR Code",
      "products": "Products",
      "orders": "Orders",
      "profile": "Profile",
      "logout": "Logout",
      
      // Farmer Dashboard
      "uploadDocuments": "Upload Documents",
      "generateQR": "Generate QR Code",
      "qrCodes": "Generated QR Codes",
      "orderStatus": "Order Status",
      "pendingApproval": "Pending Approval",
      "approved": "Approved",
      
      // Customer Pages
      "scanToVerify": "Scan QR Code to Verify",
      "provenance": "Provenance Information",
      "productCatalog": "Product Catalog",
      "addToCart": "Add to Cart",
      "checkout": "Checkout",
      "orderTracking": "Order Tracking",
      
      // Order Status
      "ordered": "Ordered",
      "packed": "Packed", 
      "shipped": "Shipped",
      "delivered": "Delivered",
      
      // Voice
      "voiceSearch": "Voice Search",
      "listenMode": "Listening...",
      "playStatus": "Play Status",
    }
  },
  hi: {
    translation: {
      "welcome": "आयुर्चेन में आपका स्वागत है",
      "tagline": "ब्लॉकचेन-संचालित आयुर्वेदिक जड़ी-बूटी ट्रेसेबिलिटी",
      "selectRole": "अपनी भूमिका चुनें",
      "farmer": "किसान",
      "customer": "ग्राहक",
      "login": "लॉगिन",
      "register": "पंजीकरण",
      "email": "ईमेल",
      "password": "पासवर्ड",
      "name": "नाम",
      "phone": "फोन",
      "farmLocation": "खेत का स्थान",
      "shippingAddress": "शिपिंग पता",
      "dashboard": "डैशबोर्ड",
      "scanQR": "QR कोड स्कैन करें",
      "products": "उत्पाद",
      "orders": "ऑर्डर",
      "generateQR": "QR कोड जेनरेट करें",
      "orderTracking": "ऑर्डर ट्रैकिंग",
    }
  },
  ta: {
    translation: {
      "welcome": "ஆயுர்चைனில் வரவேற்கிறோம்",
      "tagline": "பிளாக்செயின் இயக்கும் ஆயுர்வேத மூலிகை கண்காணிப்பு",
      "selectRole": "உங்கள் பாத்திரத்தைத் தேர்ந்தெடுக்கவும்",
      "farmer": "விவசாயி",
      "customer": "வாடிக்கையாளர்",
      "login": "உள்நுழைக",
      "register": "பதிவு செய்க",
      "dashboard": "டேஷ்போர்ட்",
      "products": "பொருட்கள்",
      "orders": "ஆர்டர்கள்",
    }
  },
  te: {
    translation: {
      "welcome": "ఆయుర్చైన్‌కు స్వాగతం",
      "tagline": "బ్లాక్‌చైన్-శక్తితో ఆయుర్వేద మూలికల గుర్తింపు",
      "selectRole": "మీ పాత్రను ఎంచుకోండి",
      "farmer": "రైతు",
      "customer": "కస్టమర్",
      "login": "లాగిన్",
      "register": "రిజిస్టర్",
      "dashboard": "డాష్‌బోర్డ్",
      "products": "ఉత్పత్తులు",
      "orders": "ఆర్డర్లు",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;