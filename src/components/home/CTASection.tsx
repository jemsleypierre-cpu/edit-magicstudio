import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Shield, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Download,
    title: "Téléchargement instantané",
    description: "Accès immédiat après paiement",
  },
  {
    icon: Shield,
    title: "Garantie 14 jours",
    description: "Satisfait ou remboursé",
  },
  {
    icon: Sparkles,
    title: "Mises à jour gratuites",
    description: "À vie sur tous vos achats",
  },
];

const CTASection = () => {
  return (
    <section className="section-padding bg-card relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[150px]" />

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA */}
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-6">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Prêt à élever votre éditing ?
              </span>
            </span>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Rejoignez des milliers de{" "}
              <span className="text-gradient-gold">créateurs</span>
            </h2>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
              Commencez dès aujourd'hui à créer des visuels professionnels avec
              nos outils d'édition premium. Satisfaction garantie.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild variant="gold" size="xl">
                <Link to="/boutique">
                  Explorer les produits
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link to="/a-propos">En savoir plus</Link>
              </Button>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="flex flex-col items-center text-center p-6 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-4 bg-primary/10 rounded-2xl mb-4 border border-primary/20">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
