import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    category: "Commandes & Paiement",
    questions: [
      {
        question: "Comment passer commande ?",
        answer:
          "Choisissez vos produits, ajoutez-les au panier, puis procédez au paiement. Vous recevrez un email avec les liens de téléchargement immédiatement après le paiement.",
      },
      {
        question: "Quels modes de paiement acceptez-vous ?",
        answer:
          "Nous acceptons les cartes bancaires (Visa, Mastercard, American Express) et PayPal. Tous les paiements sont sécurisés par chiffrement SSL.",
      },
      {
        question: "Puis-je obtenir une facture ?",
        answer:
          "Oui, une facture est automatiquement générée et envoyée par email après chaque achat. Vous pouvez également la demander via notre formulaire de contact.",
      },
      {
        question: "Les prix sont-ils TTC ?",
        answer:
          "Oui, tous les prix affichés sont en dollars américains (USD).",
      },
    ],
  },
  {
    category: "Produits & Téléchargement",
    questions: [
      {
        question: "Comment télécharger mes produits ?",
        answer:
          "Après le paiement, vous recevez un email avec les liens de téléchargement. Ces liens restent valides pendant 30 jours. En cas de problème, contactez-nous.",
      },
      {
        question: "Combien de fois puis-je télécharger mes fichiers ?",
        answer:
          "Vous pouvez télécharger vos fichiers jusqu'à 5 fois par lien. Si vous avez besoin de plus de téléchargements, contactez notre support.",
      },
      {
        question: "Les produits sont-ils compatibles avec mon logiciel ?",
        answer:
          "Chaque fiche produit indique les logiciels compatibles. Nos LUTs fonctionnent avec DaVinci Resolve, Premiere Pro, Final Cut Pro. Les Presets avec Lightroom, et les Actions avec Photoshop CC.",
      },
      {
        question: "Comment installer les LUTs/Presets/Actions ?",
        answer:
          "Un guide d'installation PDF est inclus avec chaque achat. Vous y trouverez des instructions détaillées pour chaque logiciel compatible.",
      },
    ],
  },
  {
    category: "Licence & Utilisation",
    questions: [
      {
        question: "Puis-je utiliser les produits pour des projets commerciaux ?",
        answer:
          "Oui, la licence inclut l'usage commercial. Vous pouvez utiliser nos produits pour vos projets clients, vidéos YouTube monétisées, etc.",
      },
      {
        question: "Puis-je partager les fichiers avec mon équipe ?",
        answer:
          "La licence est personnelle et non transférable. Pour un usage en équipe, chaque membre doit posséder sa propre licence. Contactez-nous pour les licences multi-utilisateurs.",
      },
      {
        question: "Puis-je revendre ou redistribuer les produits ?",
        answer:
          "Non, la revente ou redistribution des fichiers est strictement interdite. La licence vous autorise uniquement à utiliser les produits dans vos créations.",
      },
    ],
  },
  {
    category: "Remboursement & Support",
    questions: [
      {
        question: "Proposez-vous des remboursements ?",
        answer:
          "Étant donné la nature numérique de nos produits, nous n'offrons pas de remboursement après téléchargement. Cependant, si vous rencontrez un problème technique, contactez-nous et nous ferons notre possible pour vous aider.",
      },
      {
        question: "Comment contacter le support ?",
        answer:
          "Envoyez-nous un email à contact@frleystudios.com. Nous répondons généralement sous 24 à 48 heures ouvrées.",
      },
      {
        question: "Que faire si je ne reçois pas mon email de téléchargement ?",
        answer:
          "Vérifiez d'abord vos spams. Si vous ne trouvez pas l'email, contactez-nous avec votre numéro de commande et nous vous renverrons les liens.",
      },
    ],
  },
];

const FAQ = () => {
  return (
    <>
      <Helmet>
        <title>FAQ | FR LEY Studios - Questions fréquentes</title>
        <meta
          name="description"
          content="Trouvez les réponses à vos questions sur nos LUTs, Presets et Actions Photoshop."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-32 pb-20">
          <div className="container-custom max-w-4xl">
            <div className="text-center mb-16">
              <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">
                Questions <span className="text-primary">fréquentes</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Trouvez rapidement les réponses à vos questions. Si vous ne
                trouvez pas ce que vous cherchez,{" "}
                <Link to="/contact" className="text-primary hover:underline">
                  contactez-nous
                </Link>
                .
              </p>
            </div>

            <div className="space-y-8">
              {faqItems.map((category) => (
                <div key={category.category}>
                  <h2 className="font-display text-2xl font-semibold mb-4">
                    {category.category}
                  </h2>
                  <div className="bg-card rounded-2xl border border-border overflow-hidden">
                    <Accordion type="single" collapsible className="w-full">
                      {category.questions.map((item, index) => (
                        <AccordionItem
                          key={index}
                          value={`${category.category}-${index}`}
                          className="border-border"
                        >
                          <AccordionTrigger className="px-6 py-4 hover:bg-muted/50 text-left">
                            {item.question}
                          </AccordionTrigger>
                          <AccordionContent className="px-6 pb-4 text-muted-foreground">
                            {item.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 bg-card rounded-2xl p-8 border border-border text-center">
              <h3 className="font-display text-2xl font-semibold mb-4">
                Vous n'avez pas trouvé votre réponse ?
              </h3>
              <p className="text-muted-foreground mb-6">
                Notre équipe est là pour vous aider. Contactez-nous et nous vous
                répondrons dans les plus brefs délais.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default FAQ;

