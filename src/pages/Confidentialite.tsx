import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Shield, Eye, Lock, Trash2 } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const Confidentialite = () => {
  return (
    <>
      <Helmet>
        <title>Politique de Confidentialité | FR LEY Studios</title>
        <meta
          name="description"
          content="Découvrez comment FR LEY Studios protège vos données personnelles."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-32 pb-20">
          <div className="container-custom max-w-4xl">
            <h1 className="font-display text-4xl sm:text-5xl font-bold mb-8">
              Politique de <span className="text-primary">Confidentialité</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-12">
              Chez FR LEY Studios, nous attachons une grande importance à la
              protection de vos données personnelles. Cette politique explique
              comment nous collectons, utilisons et protégeons vos informations.
            </p>

            {/* Quick Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
              <div className="bg-card rounded-xl p-6 border border-border text-center">
                <Shield className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-sm">Données protégées</h3>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border text-center">
                <Eye className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-sm">Transparence totale</h3>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border text-center">
                <Lock className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-sm">Chiffrement SSL</h3>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border text-center">
                <Trash2 className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-sm">Droit à l'oubli</h3>
              </div>
            </div>

            <div className="space-y-8">
              <section className="bg-card rounded-2xl p-8 border border-border">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  1. Données collectées
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Nous collectons uniquement les données nécessaires au
                  traitement de vos commandes :
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Nom et prénom</li>
                  <li>Adresse email</li>
                  <li>Informations de paiement (traitées par notre prestataire sécurisé)</li>
                  <li>Historique des commandes</li>
                </ul>
              </section>

              <section className="bg-card rounded-2xl p-8 border border-border">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  2. Utilisation des données
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Vos données sont utilisées pour :
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Traiter et livrer vos commandes</li>
                  <li>Vous envoyer les confirmations et factures</li>
                  <li>Vous contacter en cas de problème avec votre commande</li>
                  <li>Améliorer nos services (avec votre consentement)</li>
                  <li>Vous envoyer notre newsletter (si vous y êtes inscrit)</li>
                </ul>
              </section>

              <section className="bg-card rounded-2xl p-8 border border-border">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  3. Protection des données
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Nous utilisons des mesures de sécurité avancées pour protéger
                  vos données : chiffrement SSL, serveurs sécurisés, accès
                  restreint aux données. Les informations de paiement sont
                  traitées directement par notre prestataire de paiement
                  certifié PCI-DSS et ne sont jamais stockées sur nos serveurs.
                </p>
              </section>

              <section className="bg-card rounded-2xl p-8 border border-border">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  4. Cookies
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Notre site utilise des cookies pour :
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Mémoriser votre panier</li>
                  <li>Analyser le trafic (Google Analytics)</li>
                  <li>Améliorer votre expérience utilisateur</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Vous pouvez désactiver les cookies dans les paramètres de
                  votre navigateur.
                </p>
              </section>

              <section className="bg-card rounded-2xl p-8 border border-border">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  5. Vos droits
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Conformément au RGPD, vous disposez des droits suivants :
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Droit d'accès à vos données</li>
                  <li>Droit de rectification</li>
                  <li>Droit à l'effacement (droit à l'oubli)</li>
                  <li>Droit à la portabilité</li>
                  <li>Droit d'opposition</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Pour exercer ces droits, contactez-nous à{" "}
                  <a
                    href="mailto:contact@frleystudios.com"
                    className="text-primary hover:underline"
                  >
                    contact@frleystudios.com
                  </a>
                </p>
              </section>

              <section className="bg-card rounded-2xl p-8 border border-border">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  6. Conservation des données
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Vos données sont conservées pendant la durée nécessaire au
                  traitement de vos commandes et conformément aux obligations
                  légales (10 ans pour les données de facturation). Vous pouvez
                  demander la suppression de vos données à tout moment.
                </p>
              </section>

              <section className="bg-card rounded-2xl p-8 border border-border">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  7. Modifications
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Nous nous réservons le droit de modifier cette politique à
                  tout moment. Les modifications seront publiées sur cette page
                  avec la date de mise à jour.
                </p>
                <p className="text-muted-foreground mt-4">
                  <strong>Dernière mise à jour :</strong> Janvier 2026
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
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Confidentialite;

