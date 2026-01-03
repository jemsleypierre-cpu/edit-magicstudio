import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  Lock,
  CheckCircle,
  ShoppingBag,
  CreditCard,
} from "lucide-react";
import { Elements } from "@stripe/react-stripe-js";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { stripePromise } from "@/lib/stripe";
import { formatPrice } from "@/lib/currency";
import StripePaymentForm from "@/components/checkout/StripePaymentForm";

// Mode démo : pour tester sans backend Stripe
const DEMO_MODE = true;

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isComplete, setIsComplete] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
  });
  const [step, setStep] = useState<"info" | "payment">("info");

  // Demo mode state
  const [demoProcessing, setDemoProcessing] = useState(false);
  const [demoCardNumber, setDemoCardNumber] = useState("");
  const [demoExpiry, setDemoExpiry] = useState("");
  const [demoCvc, setDemoCvc] = useState("");

  // Check for success redirect from Stripe
  useEffect(() => {
    if (searchParams.get("success") === "true") {
      setIsComplete(true);
      clearCart();
    }
  }, [searchParams, clearCart]);

  // In production, you would create a PaymentIntent on your server
  useEffect(() => {
    if (!DEMO_MODE && step === "payment" && totalPrice > 0) {
      // Example: fetch from your backend
      // fetch("/api/create-payment-intent", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ amount: totalPrice * 100 }),
      // })
      //   .then((res) => res.json())
      //   .then((data) => setClientSecret(data.clientSecret));
    }
  }, [step, totalPrice]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleDemoCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    const name = e.target.name;

    if (name === "cardNumber") {
      value = value.replace(/\s/g, "").replace(/(\d{4})/g, "$1 ").trim();
      if (value.length > 19) return;
      setDemoCardNumber(value);
    } else if (name === "expiry") {
      value = value.replace(/\D/g, "");
      if (value.length >= 2) {
        value = value.slice(0, 2) + "/" + value.slice(2, 4);
      }
      if (value.length > 5) return;
      setDemoExpiry(value);
    } else if (name === "cvc") {
      if (value.length > 3) return;
      setDemoCvc(value);
    }
  };

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const handleDemoPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setDemoProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setDemoProcessing(false);
    setIsComplete(true);
    clearCart();

    toast({
      title: "Paiement réussi !",
      description: "Vous allez recevoir vos fichiers par email.",
    });
  };

  const handleStripeSuccess = () => {
    setIsComplete(true);
    clearCart();
    toast({
      title: "Paiement réussi !",
      description: "Vous allez recevoir vos fichiers par email.",
    });
  };

  if (items.length === 0 && !isComplete) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-32 pb-20">
          <div className="container-custom text-center">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            </div>
            <h1 className="font-display text-3xl font-bold mb-4">
              Votre panier est vide
            </h1>
            <p className="text-muted-foreground mb-8">
              Ajoutez des produits à votre panier pour passer commande.
            </p>
            <Button asChild variant="gold">
              <Link to="/boutique">Découvrir nos produits</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-32 pb-20">
          <div className="container-custom max-w-2xl text-center">
            <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-8 animate-fade-up">
              <CheckCircle className="h-12 w-12 text-green-500" />
            </div>
            <h1 className="font-display text-4xl font-bold mb-4 animate-fade-up delay-100">
              Merci pour votre commande !
            </h1>
            <p className="text-lg text-muted-foreground mb-8 animate-fade-up delay-200">
              Votre paiement a été traité avec succès. Vous allez recevoir un
              email avec les liens de téléchargement de vos produits.
            </p>
            <div className="bg-card rounded-2xl p-8 border border-border mb-8 animate-fade-up delay-300">
              <h3 className="font-semibold mb-4">Prochaines étapes</h3>
              <ul className="text-left space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  Vérifiez votre boîte email (et les spams)
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  Téléchargez vos fichiers depuis le lien reçu
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  Suivez le guide d'installation inclus
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  Créez des chefs-d'œuvre !
                </li>
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up delay-400">
              <Button asChild variant="gold" size="lg">
                <Link to="/boutique">Continuer mes achats</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/contact">Besoin d'aide ?</Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Checkout | FR LEY Studios</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-28 pb-20">
          <div className="container-custom">
            <button
              onClick={() => (step === "payment" ? setStep("info") : navigate(-1))}
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              {step === "payment" ? "Retour aux informations" : "Retour"}
            </button>

            {/* Progress Steps */}
            <div className="flex items-center justify-center gap-4 mb-12">
              <div className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step === "info"
                      ? "bg-primary text-primary-foreground"
                      : "bg-primary/20 text-primary"
                  }`}
                >
                  1
                </div>
                <span className="text-sm font-medium">Informations</span>
              </div>
              <div className="w-12 h-px bg-border" />
              <div className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step === "payment"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  2
                </div>
                <span
                  className={`text-sm font-medium ${
                    step === "payment" ? "" : "text-muted-foreground"
                  }`}
                >
                  Paiement
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Form */}
              <div>
                <h1 className="font-display text-3xl font-bold mb-8">
                  {step === "info" ? "Vos informations" : "Paiement sécurisé"}
                </h1>

                {step === "info" ? (
                  <form onSubmit={handleInfoSubmit} className="space-y-6">
                    {/* Contact */}
                    <div className="bg-card rounded-2xl p-6 border border-border">
                      <h2 className="font-semibold text-lg mb-4">Contact</h2>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="votre@email.com"
                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
                      />
                      <p className="text-sm text-muted-foreground mt-2">
                        Vos fichiers seront envoyés à cette adresse
                      </p>
                    </div>

                    {/* Name */}
                    <div className="bg-card rounded-2xl p-6 border border-border">
                      <h2 className="font-semibold text-lg mb-4">
                        Informations de facturation
                      </h2>
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                          placeholder="Prénom"
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
                        />
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                          placeholder="Nom"
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
                        />
                      </div>
                    </div>

                    <Button type="submit" variant="gold" size="xl" className="w-full">
                      Continuer vers le paiement
                    </Button>
                  </form>
                ) : (
                  <div className="space-y-6">
                    {/* Customer Info Summary */}
                    <div className="bg-card rounded-2xl p-6 border border-border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-muted-foreground">Email</span>
                        <span className="font-medium">{formData.email}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Nom</span>
                        <span className="font-medium">
                          {formData.firstName} {formData.lastName}
                        </span>
                      </div>
                    </div>

                    {/* Payment Form */}
                    <div className="bg-card rounded-2xl p-6 border border-border">
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="font-semibold text-lg flex items-center gap-2">
                          <CreditCard className="h-5 w-5 text-primary" />
                          Carte bancaire
                        </h2>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Lock className="h-4 w-4" />
                          <span className="text-sm">SSL sécurisé</span>
                        </div>
                      </div>

                      {DEMO_MODE ? (
                        // Demo mode - simulated payment
                        <form onSubmit={handleDemoPayment} className="space-y-4">
                          <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg mb-4">
                            <p className="text-sm text-primary">
                              🧪 <strong>Mode démo</strong> - Utilisez la carte test :{" "}
                              <code className="bg-primary/20 px-1 rounded">
                                4242 4242 4242 4242
                              </code>
                            </p>
                          </div>

                          <div>
                            <label className="block text-sm font-medium mb-2">
                              Numéro de carte
                            </label>
                            <input
                              type="text"
                              name="cardNumber"
                              value={demoCardNumber}
                              onChange={handleDemoCardChange}
                              required
                              placeholder="4242 4242 4242 4242"
                              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium mb-2">
                                Expiration
                              </label>
                              <input
                                type="text"
                                name="expiry"
                                value={demoExpiry}
                                onChange={handleDemoCardChange}
                                required
                                placeholder="MM/AA"
                                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-2">
                                CVC
                              </label>
                              <input
                                type="text"
                                name="cvc"
                                value={demoCvc}
                                onChange={handleDemoCardChange}
                                required
                                placeholder="123"
                                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
                              />
                            </div>
                          </div>

                          <Button
                            type="submit"
                            variant="gold"
                            size="xl"
                            className="w-full mt-4"
                            disabled={demoProcessing}
                          >
                            {demoProcessing ? (
                              <>
                                <div className="h-5 w-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                                Traitement en cours...
                              </>
                            ) : (
                              <>
                                <Lock className="mr-2 h-5 w-5" />
                                Payer {formatPrice(totalPrice)}
                              </>
                            )}
                          </Button>
                        </form>
                      ) : clientSecret ? (
                        // Production mode - real Stripe Elements
                        <Elements
                          stripe={stripePromise}
                          options={{
                            clientSecret,
                            appearance: {
                              theme: "night",
                              variables: {
                                colorPrimary: "#4dd4e1",
                                colorBackground: "#0d3a52",
                                colorText: "#fafafa",
                                colorDanger: "#ef4444",
                                fontFamily: "Inter, system-ui, sans-serif",
                                borderRadius: "8px",
                              },
                            },
                          }}
                        >
                          <StripePaymentForm
                            totalPrice={totalPrice}
                            onSuccess={handleStripeSuccess}
                            customerEmail={formData.email}
                          />
                        </Elements>
                      ) : (
                        <div className="text-center py-8">
                          <div className="h-8 w-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
                          <p className="text-muted-foreground">
                            Chargement du formulaire de paiement...
                          </p>
                        </div>
                      )}
                    </div>

                    <p className="text-center text-sm text-muted-foreground">
                      En payant, vous acceptez nos{" "}
                      <Link to="/cgv" className="text-primary hover:underline">
                        CGV
                      </Link>{" "}
                      et notre{" "}
                      <Link
                        to="/confidentialite"
                        className="text-primary hover:underline"
                      >
                        Politique de confidentialité
                      </Link>
                    </p>
                  </div>
                )}
              </div>

              {/* Order Summary */}
              <div className="lg:sticky lg:top-28 lg:self-start">
                <div className="bg-card rounded-2xl p-6 border border-border">
                  <h2 className="font-display text-xl font-semibold mb-6">
                    Récapitulatif
                  </h2>

                  <div className="space-y-4 mb-6">
                    {items.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex gap-4 pb-4 border-b border-border last:border-0 last:pb-0"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-foreground truncate">
                            {item.product.name}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            Qté: {item.quantity}
                          </p>
                        </div>
                        <span className="font-semibold">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 pt-4 border-t border-border">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Sous-total</span>
                      <span>{formatPrice(totalPrice)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>TCA (10%)</span>
                      <span>Incluse</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold pt-3 border-t border-border">
                      <span>Total</span>
                      <span className="font-display text-2xl text-primary">
                        {formatPrice(totalPrice)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-muted/50 rounded-xl">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Lock className="h-4 w-4 text-primary" />
                      <span>Paiement 100% sécurisé par Stripe</span>
                    </div>
                  </div>

                  {/* Payment methods */}
                  <div className="mt-4 flex items-center justify-center gap-2">
                    <div className="px-2 py-1 bg-muted rounded text-xs font-medium">
                      VISA
                    </div>
                    <div className="px-2 py-1 bg-muted rounded text-xs font-medium">
                      Mastercard
                    </div>
                    <div className="px-2 py-1 bg-muted rounded text-xs font-medium">
                      AMEX
                    </div>
                    <div className="px-2 py-1 bg-muted rounded text-xs font-medium">
                      Apple Pay
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Checkout;
