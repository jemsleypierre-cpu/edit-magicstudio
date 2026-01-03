import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sophie Martin",
    role: "Photographe Mariage",
    content:
      "Ces LUTs ont complètement transformé mon workflow. Mes clients sont épatés par la qualité cinématique de leurs vidéos de mariage. Je recommande à 100%!",
    rating: 5,
    avatar: "SM",
  },
  {
    id: 2,
    name: "Lucas Dubois",
    role: "Vidéaste Freelance",
    content:
      "Enfin des presets qui ne dénaturent pas les couleurs de peau. Le rendu est naturel et professionnel. J'ai gagné énormément de temps en post-production.",
    rating: 5,
    avatar: "LD",
  },
  {
    id: 3,
    name: "Emma Bernard",
    role: "Créatrice de contenu",
    content:
      "Les bundles sont incroyables pour le rapport qualité-prix. J'utilise les actions Photoshop quotidiennement pour mes retouches Instagram.",
    rating: 5,
    avatar: "EB",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -translate-y-1/2" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm tracking-wider uppercase mb-2 block">
            Témoignages
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Ce que disent nos <span className="text-primary">créateurs</span>
          </h2>
          <p className="text-muted-foreground">
            Rejoignez des milliers de créateurs qui font confiance à Best
            Editing FR LEY pour sublimer leurs créations.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-card rounded-2xl p-8 border border-border card-hover animate-fade-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="h-10 w-10 text-primary/30" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 text-primary fill-primary"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground leading-relaxed mb-8">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="font-semibold text-primary">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
