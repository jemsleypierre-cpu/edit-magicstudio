import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Camera, Award, Users, Heart } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import portfolio1 from "@/assets/portfolio-1.jpeg";
import portfolio2 from "@/assets/portfolio-2.jpeg";

const values = [
  {
    icon: Camera,
    title: "Qualité Premium",
    description:
      "Chaque produit est créé et testé par des professionnels pour garantir des résultats exceptionnels.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "Nous nous engageons à fournir les meilleurs outils d'édition pour sublimer vos créations.",
  },
  {
    icon: Users,
    title: "Communauté",
    description:
      "Rejoignez une communauté de créateurs passionnés qui partagent les mêmes valeurs.",
  },
  {
    icon: Heart,
    title: "Passion",
    description:
      "Notre passion pour la photographie et la vidéo guide chacune de nos créations.",
  },
];

const About = () => {
  return (
    <>
      <Helmet>
        <title>À propos | FR LEY Studios - Notre histoire</title>
        <meta
          name="description"
          content="Découvrez l'histoire de FR LEY Studios et notre passion pour créer les meilleurs outils d'édition pour les créateurs."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-32">
          {/* Hero Section */}
          <section className="section-padding">
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="animate-fade-up">
                  <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
                    Notre histoire
                  </span>
                  <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                    Créés par des{" "}
                    <span className="text-primary">créateurs</span>, pour les
                    créateurs
                  </h1>
                  <p className="text-lg text-muted-foreground mb-8">
                    FR LEY Studios est né de la passion pour la photographie et
                    la vidéo. Notre mission : vous fournir les outils d'édition
                    les plus professionnels pour sublimer vos créations et
                    libérer votre créativité.
                  </p>
                  <Button asChild variant="gold" size="lg">
                    <Link to="/boutique">
                      Découvrir nos produits
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>

                <div className="relative animate-fade-up delay-200">
                  <div className="relative">
                    <img
                      src={portfolio1}
                      alt="FR LEY Studios"
                      className="w-full rounded-2xl shadow-elevated"
                    />
                    <div className="absolute -bottom-8 -left-8 w-48 h-48 rounded-2xl overflow-hidden border-4 border-background shadow-card hidden md:block">
                      <img
                        src={portfolio2}
                        alt="Portfolio"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats */}
          <section className="py-16 bg-card border-y border-border">
            <div className="container-custom">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="font-display text-4xl md:text-5xl font-bold text-primary mb-2">
                    50+
                  </div>
                  <div className="text-muted-foreground">Produits créés</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-4xl md:text-5xl font-bold text-primary mb-2">
                    2K+
                  </div>
                  <div className="text-muted-foreground">Créateurs actifs</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-4xl md:text-5xl font-bold text-primary mb-2">
                    10K+
                  </div>
                  <div className="text-muted-foreground">Téléchargements</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-4xl md:text-5xl font-bold text-primary mb-2">
                    5★
                  </div>
                  <div className="text-muted-foreground">Note moyenne</div>
                </div>
              </div>
            </div>
          </section>

          {/* Values */}
          <section className="section-padding">
            <div className="container-custom">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="text-primary font-medium text-sm tracking-wider uppercase mb-2 block">
                  Nos valeurs
                </span>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                  Ce qui nous <span className="text-primary">anime</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {values.map((value, index) => (
                  <div
                    key={value.title}
                    className="text-center p-8 bg-card rounded-2xl border border-border card-hover animate-fade-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="inline-flex p-4 bg-primary/10 rounded-2xl mb-6 border border-primary/20">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="section-padding bg-card">
            <div className="container-custom text-center">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                Prêt à sublimer vos <span className="text-primary">créations</span> ?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Rejoignez notre communauté de créateurs et découvrez nos outils
                d'édition professionnels.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild variant="gold" size="lg">
                  <Link to="/boutique">
                    Explorer la boutique
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/contact">Nous contacter</Link>
                </Button>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default About;
