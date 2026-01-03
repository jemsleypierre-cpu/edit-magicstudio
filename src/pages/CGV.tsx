import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const CGV = () => {
  return (
    <>
      <Helmet>
        <title>Conditions Générales de Vente | FR LEY Studios</title>
        <meta
          name="description"
          content="Consultez les conditions générales de vente de FR LEY Studios."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-32 pb-20">
          <div className="container-custom max-w-4xl">
            <h1 className="font-display text-4xl sm:text-5xl font-bold mb-8">
              Conditions Générales de <span className="text-primary">Vente</span>
            </h1>

            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-muted-foreground mb-8">
                Dernière mise à jour : Janvier 2026
              </p>

              <div className="space-y-8">
                <section className="bg-card rounded-2xl p-8 border border-border">
                  <h2 className="font-display text-2xl font-semibold mb-4">
                    Article 1 - Objet
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Les présentes conditions générales de vente régissent les
                    relations contractuelles entre FR LEY Studios et ses clients
                    pour la vente de produits numériques (LUTs, Presets, Actions
                    Photoshop). Toute commande implique l'acceptation sans
                    réserve des présentes CGV.
                  </p>
                </section>

                <section className="bg-card rounded-2xl p-8 border border-border">
                  <h2 className="font-display text-2xl font-semibold mb-4">
                    Article 2 - Produits
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Les produits proposés sont des fichiers numériques
                    téléchargeables. Chaque produit est décrit avec le maximum
                    de précision. Les images et descriptions sont fournies à
                    titre indicatif.
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>LUTs : Fichiers .cube compatibles avec les logiciels de montage</li>
                    <li>Presets : Fichiers .xmp et .dng pour Lightroom</li>
                    <li>Actions : Fichiers .atn pour Adobe Photoshop</li>
                  </ul>
                </section>

                <section className="bg-card rounded-2xl p-8 border border-border">
                  <h2 className="font-display text-2xl font-semibold mb-4">
                    Article 3 - Prix
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Les prix sont indiqués en euros TTC. FR LEY Studios se
                    réserve le droit de modifier ses prix à tout moment, les
                    produits étant facturés au prix en vigueur lors de la
                    validation de la commande.
                  </p>
                </section>

                <section className="bg-card rounded-2xl p-8 border border-border">
                  <h2 className="font-display text-2xl font-semibold mb-4">
                    Article 4 - Commande et Paiement
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    La commande est validée après paiement intégral. Les modes
                    de paiement acceptés sont :
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Carte bancaire (Visa, Mastercard, American Express)</li>
                    <li>PayPal</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Les paiements sont sécurisés par chiffrement SSL.
                  </p>
                </section>

                <section className="bg-card rounded-2xl p-8 border border-border">
                  <h2 className="font-display text-2xl font-semibold mb-4">
                    Article 5 - Livraison
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Les produits numériques sont livrés par email immédiatement
                    après validation du paiement. Un lien de téléchargement est
                    envoyé à l'adresse email fournie lors de la commande. Ce
                    lien reste valide pendant 30 jours.
                  </p>
                </section>

                <section className="bg-card rounded-2xl p-8 border border-border">
                  <h2 className="font-display text-2xl font-semibold mb-4">
                    Article 6 - Droit de rétractation
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Conformément à l'article L221-28 du Code de la consommation,
                    le droit de rétractation ne s'applique pas aux contenus
                    numériques fournis immédiatement après l'achat. En validant
                    votre commande, vous reconnaissez renoncer expressément à ce
                    droit.
                  </p>
                </section>

                <section className="bg-card rounded-2xl p-8 border border-border">
                  <h2 className="font-display text-2xl font-semibold mb-4">
                    Article 7 - Licence d'utilisation
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    L'achat confère une licence personnelle, non exclusive et
                    non transférable pour :
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Usage personnel et professionnel</li>
                    <li>Utilisation sur un nombre illimité de projets</li>
                    <li>Usage commercial autorisé</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Il est interdit de revendre, redistribuer ou partager les
                    fichiers achetés.
                  </p>
                </section>

                <section className="bg-card rounded-2xl p-8 border border-border">
                  <h2 className="font-display text-2xl font-semibold mb-4">
                    Article 8 - Support
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Pour toute question ou assistance, contactez-nous à{" "}
                    <a
                      href="mailto:contact@frleystudios.com"
                      className="text-primary hover:underline"
                    >
                      contact@frleystudios.com
                    </a>
                    . Nous nous engageons à répondre sous 48h ouvrées.
                  </p>
                </section>

                <section className="bg-card rounded-2xl p-8 border border-border">
                  <h2 className="font-display text-2xl font-semibold mb-4">
                    Article 9 - Litiges
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Les présentes CGV sont soumises au droit haïtien. En cas de
                    litige, une solution amiable sera recherchée avant toute
                    action judiciaire. À défaut, les tribunaux haïtiens seront
                    compétents.
                  </p>
                </section>
              </div>

              <div className="mt-12 text-center">
                <Link
                  to="/contact"
                  className="text-primary hover:underline font-medium"
                >
                  Des questions ? Contactez-nous
                </Link>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default CGV;

