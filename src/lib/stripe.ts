import { loadStripe } from "@stripe/stripe-js";

// Remplacez par votre clé publique Stripe
// Mode TEST: pk_test_...
// Mode LIVE: pk_live_...
const STRIPE_PUBLIC_KEY = import.meta.env.VITE_STRIPE_PUBLIC_KEY || "pk_test_VOTRE_CLE_PUBLIQUE";

export const stripePromise = loadStripe(STRIPE_PUBLIC_KEY);

// Configuration des options d'apparence pour Stripe Elements
export const stripeElementsOptions = {
  fonts: [
    {
      cssSrc: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap",
    },
  ],
};

// Style personnalisé pour les éléments Stripe - FR LEY Blue Theme
export const stripeElementStyle = {
  style: {
    base: {
      fontSize: "16px",
      color: "#ffffff",
      fontFamily: "Inter, system-ui, sans-serif",
      fontSmoothing: "antialiased",
      "::placeholder": {
        color: "#6b9bb8",
      },
      backgroundColor: "transparent",
    },
    invalid: {
      color: "#ef4444",
      iconColor: "#ef4444",
    },
  },
};

