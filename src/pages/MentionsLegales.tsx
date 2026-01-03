import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const MentionsLegales = () => {
  return (
    <>
      <Helmet>
        <title>Mentions Légales | FR LEY Studios</title>
        <meta
          name="description"
          content="Mentions légales et informations juridiques de FR LEY Studios."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-32 pb-20">
          <div className="container-custom max-w-4xl">
            <h1 className="font-display text-4xl sm:text-5xl font-bold mb-8">
              Mentions <span className="text-primary">Légales</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-12">
              Conformément aux dispositions des articles 6-III et 19 de la Loi
              n° 2004-575 du 21 juin 2004 pour la Confiance dans l'économie
              numérique (LCEN).
            </p>

            <div className="space-y-8">
              <section className="bg-card rounded-2xl p-8 border border-border">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  Éditeur du site
                </h2>
                <div className="text-muted-foreground leading-relaxed space-y-2">
                  <p>
                    <strong>Raison sociale :</strong> FR LEY Studios
                  </p>
                  <p>
                    <strong>Forme juridique :</strong> Auto-entrepreneur
                  </p>
                  <p>
                    <strong>Adresse :</strong> Haïti, Cap-Haïtien
                  </p>
                  <p>
                    <strong>Email :</strong>{" "}
                    <a
                      href="mailto:contact@frleystudios.com"
                      className="text-primary hover:underline"
                    >
                      contact@frleystudios.com
                    </a>
                  </p>
                  <p>
                    <strong>Directeur de la publication :</strong> FR LEY
                  </p>
                </div>
              </section>

              <section className="bg-card rounded-2xl p-8 border border-border">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  Hébergement
                </h2>
                <div className="text-muted-foreground leading-relaxed space-y-2">
                  <p>
                    <strong>Hébergeur :</strong> Vercel Inc.
                  </p>
                  <p>
                    <strong>Adresse :</strong> 340 S Lemon Ave #4133, Walnut, CA
                    91789, USA
                  </p>
                  <p>
                    <strong>Site web :</strong>{" "}
                    <a
                      href="https://vercel.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      vercel.com
                    </a>
                  </p>
                </div>
              </section>

              <section className="bg-card rounded-2xl p-8 border border-border">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  Propriété intellectuelle
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  L'ensemble du contenu de ce site (textes, images, vidéos,
                  logos, graphismes, etc.) est la propriété exclusive de FR LEY
                  Studios ou de ses partenaires. Toute reproduction, distribution,
                  modification ou utilisation de ce contenu sans autorisation
                  préalable est strictement interdite et constitue une
                  contrefaçon sanctionnée par le Code de la propriété
                  intellectuelle.
                </p>
              </section>

              <section className="bg-card rounded-2xl p-8 border border-border">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  Données personnelles
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Les informations recueillies sur ce site font l'objet d'un
                  traitement informatique destiné à la gestion des commandes et
                  à la relation client. Conformément au RGPD, vous disposez d'un
                  droit d'accès, de rectification et de suppression de vos
                  données. Pour plus d'informations, consultez notre{" "}
                  <Link
                    to="/confidentialite"
                    className="text-primary hover:underline"
                  >
                    Politique de confidentialité
                  </Link>
                  .
                </p>
              </section>

              <section className="bg-card rounded-2xl p-8 border border-border">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  Cookies
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Ce site utilise des cookies pour améliorer l'expérience
                  utilisateur, analyser le trafic et personnaliser le contenu.
                  En continuant à naviguer sur ce site, vous acceptez
                  l'utilisation de cookies. Vous pouvez configurer votre
                  navigateur pour refuser les cookies.
                </p>
              </section>

              <section className="bg-card rounded-2xl p-8 border border-border">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  Liens hypertextes
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Ce site peut contenir des liens vers d'autres sites. FR LEY
                  Studios n'exerce aucun contrôle sur ces sites et décline toute
                  responsabilité quant à leur contenu ou leurs pratiques en
                  matière de protection des données.
                </p>
              </section>

              <section className="bg-card rounded-2xl p-8 border border-border">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  Droit applicable
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Les présentes mentions légales sont régies par le droit
                  haïtien. En cas de litige, les tribunaux haïtiens seront
                  seuls compétents.
                </p>
              </section>

              <section className="bg-card rounded-2xl p-8 border border-border">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  Crédits
                </h2>
                <div className="text-muted-foreground leading-relaxed space-y-2">
                  <p>
                    <strong>Conception et développement :</strong> FR LEY Studios
                  </p>
                  <p>
                    <strong>Photographies :</strong> FR LEY Studios
                  </p>
                </div>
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

export default MentionsLegales;

