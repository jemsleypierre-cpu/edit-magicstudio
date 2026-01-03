import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { Star, Download, SlidersHorizontal } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { products, categories } from "@/data/products";
import { formatPrice } from "@/lib/currency";

type SortOption = "recent" | "price-asc" | "price-desc" | "popular";

const Boutique = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState(150);
  const [sortBy, setSortBy] = useState<SortOption>("recent");
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleCategoryChange = (categoryId: string) => {
    if (categoryId === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", categoryId);
    }
    setSearchParams(searchParams);
  };

  const handleAddToCart = (e: React.MouseEvent, product: typeof products[0]) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({
      title: "Ajouté au panier !",
      description: `${product.name} a été ajouté à votre panier.`,
    });
  };

  const filteredAndSortedProducts = useMemo(() => {
    let result = products;

    // Filter by category
    if (activeCategory !== "all") {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Filter by price
    result = result.filter((p) => p.price <= priceRange);

    // Sort
    switch (sortBy) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "popular":
        result = [...result].sort((a, b) => b.reviews - a.reviews);
        break;
      case "recent":
      default:
        // Keep original order (newest first)
        break;
    }

    return result;
  }, [activeCategory, priceRange, sortBy]);

  return (
    <>
      <Helmet>
        <title>Boutique | FR LEY Studios - LUTs, Presets & Actions</title>
        <meta
          name="description"
          content="Découvrez notre collection de LUTs cinématiques, Presets Lightroom et Actions Photoshop. Des outils professionnels pour sublimer vos créations."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-32 pb-20">
          <div className="container-custom">
            {/* Page Header */}
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                Tous nos <span className="text-primary">produits</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                De la retouche portrait aux effets cinématiques, trouvez l'outil
                parfait pour votre workflow créatif.
              </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar Filters - Desktop */}
              <aside className="hidden lg:block w-64 flex-shrink-0">
                <div className="sticky top-28 space-y-6">
                  {/* Categories */}
                  <div className="bg-card rounded-2xl p-6 border border-border">
                    <h3 className="font-semibold text-foreground mb-4">
                      Catégories
                    </h3>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => handleCategoryChange(category.id)}
                          className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-300 ${
                            activeCategory === category.id
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          <span className="font-medium">{category.name}</span>
                          <span className="text-sm">{category.count}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Filter */}
                  <div className="bg-card rounded-2xl p-6 border border-border">
                    <h3 className="font-semibold text-foreground mb-4">
                      Prix maximum
                    </h3>
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>$0</span>
                        <span className="font-semibold text-primary">
                          {formatPrice(priceRange)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="150"
                        step="5"
                        value={priceRange}
                        onChange={(e) => setPriceRange(Number(e.target.value))}
                        className="w-full accent-primary cursor-pointer"
                      />
                      <p className="text-xs text-muted-foreground">
                        {filteredAndSortedProducts.length} produit(s) trouvé(s)
                      </p>
                    </div>
                  </div>
                </div>
              </aside>

              {/* Main Content */}
              <div className="flex-1">
                {/* Toolbar */}
                <div className="flex items-center justify-between mb-8">
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">
                      {filteredAndSortedProducts.length}
                    </span>{" "}
                    produit(s)
                  </p>

                  <div className="flex items-center gap-4">
                    {/* Mobile Filter Toggle */}
                    <Button
                      variant="outline"
                      size="sm"
                      className="lg:hidden"
                      onClick={() => setShowFilters(!showFilters)}
                    >
                      <SlidersHorizontal className="h-4 w-4 mr-2" />
                      Filtres
                    </Button>

                    {/* Sort */}
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="bg-card border border-border rounded-lg px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="recent">Plus récent</option>
                      <option value="price-asc">Prix croissant</option>
                      <option value="price-desc">Prix décroissant</option>
                      <option value="popular">Meilleures ventes</option>
                    </select>
                  </div>
                </div>

                {/* Mobile Filters */}
                {showFilters && (
                  <div className="lg:hidden mb-8 bg-card rounded-2xl p-6 border border-border animate-fade-in space-y-6">
                    <div>
                      <h3 className="font-semibold text-foreground mb-4">
                        Catégories
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {categories.map((category) => (
                          <button
                            key={category.id}
                            onClick={() => handleCategoryChange(category.id)}
                            className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                              activeCategory === category.id
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {category.name}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-4">
                        Prix maximum: {formatPrice(priceRange)}
                      </h3>
                      <input
                        type="range"
                        min="0"
                        max="150"
                        step="5"
                        value={priceRange}
                        onChange={(e) => setPriceRange(Number(e.target.value))}
                        className="w-full accent-primary"
                      />
                    </div>
                  </div>
                )}

                {/* Products Grid */}
                {filteredAndSortedProducts.length === 0 ? (
                  <div className="text-center py-16">
                    <p className="text-muted-foreground text-lg mb-4">
                      Aucun produit ne correspond à vos critères.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setPriceRange(100);
                        handleCategoryChange("all");
                      }}
                    >
                      Réinitialiser les filtres
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredAndSortedProducts.map((product, index) => (
                      <Link
                        key={product.id}
                        to={`/produit/${product.id}`}
                        className="group animate-fade-up"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <div className="bg-card rounded-2xl overflow-hidden border border-border card-hover">
                          {/* Image */}
                          <div className="relative aspect-[4/5] overflow-hidden">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            {product.badge && (
                              <span className="absolute top-4 left-4 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                                {product.badge}
                              </span>
                            )}

                            <div className="absolute bottom-4 left-4 right-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                              <Button
                                variant="gold"
                                className="w-full"
                                size="sm"
                                onClick={(e) => handleAddToCart(e, product)}
                              >
                                <Download className="mr-2 h-4 w-4" />
                                Ajouter au panier
                              </Button>
                            </div>
                          </div>

                          {/* Info */}
                          <div className="p-5">
                            <span className="text-xs font-medium text-primary uppercase tracking-wider">
                              {product.category}
                            </span>
                            <h3 className="font-display text-lg font-semibold text-foreground mb-1 mt-1 group-hover:text-primary transition-colors duration-300">
                              {product.name}
                            </h3>
                            <p className="text-sm text-muted-foreground mb-3">
                              {product.description}
                            </p>

                            <div className="flex items-center gap-2 mb-3">
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < Math.floor(product.rating)
                                        ? "text-primary fill-primary"
                                        : "text-muted"
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-xs text-muted-foreground">
                                ({product.reviews})
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="font-display text-xl font-bold text-foreground">
                                {formatPrice(product.price)}
                              </span>
                              {product.originalPrice && (
                                <span className="text-sm text-muted-foreground line-through">
                                  {formatPrice(product.originalPrice)}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Boutique;
