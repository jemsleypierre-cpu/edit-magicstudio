import { Link } from "react-router-dom";
import { ArrowRight, Film, Palette, Wand2, Package } from "lucide-react";
import portfolio1 from "@/assets/portfolio-1.jpeg";
import portfolio2 from "@/assets/portfolio-2.jpeg";
import portfolio3 from "@/assets/portfolio-3.jpeg";
import portfolio4 from "@/assets/portfolio-4.jpeg";

const categories = [
  {
    id: "luts",
    name: "LUTs Cinematic",
    description: "Transformez vos vidéos avec des looks cinéma professionnels",
    icon: Film,
    image: portfolio1,
    count: 15,
  },
  {
    id: "presets",
    name: "Presets Portrait",
    description: "Des styles photo cohérents en un seul clic",
    icon: Palette,
    image: portfolio2,
    count: 20,
  },
  {
    id: "actions",
    name: "Actions Photoshop",
    description: "Automatisez votre retouche et gagnez des heures",
    icon: Wand2,
    image: portfolio3,
    count: 12,
  },
  {
    id: "bundles",
    name: "Bundles Complets",
    description: "Économisez jusqu'à 40% avec nos packs complets",
    icon: Package,
    image: portfolio4,
    count: 8,
  },
];

const CategoriesSection = () => {
  return (
    <section className="section-padding bg-card">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm tracking-wider uppercase mb-2 block">
            Catégories
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Trouvez votre <span className="text-primary">style</span>
          </h2>
          <p className="text-muted-foreground">
            Des LUTs cinématiques aux Presets portrait, trouvez l'outil parfait
            pour votre workflow créatif.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={`/boutique?category=${category.id}`}
              className="group animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-80 rounded-2xl overflow-hidden">
                {/* Background Image */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="mb-4 p-3 bg-primary/20 backdrop-blur-sm rounded-xl w-fit border border-primary/30 group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                    <category.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>

                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {category.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-primary">
                      {category.count} produits
                    </span>
                    <span className="flex items-center text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                      Explorer
                      <ArrowRight className="ml-1 h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
