import { useParams, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  Star,
  Download,
  Check,
  ShoppingCart,
  Share2,
  Heart,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { getProductById, products } from "@/data/products";
import { formatPrice } from "@/lib/currency";
import { useToast } from "@/hooks/use-toast";

const Product = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toast } = useToast();

  const product = getProductById(Number(id));

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-32 pb-20">
          <div className="container-custom text-center">
            <h1 className="font-display text-4xl font-bold mb-4">
              Produit non trouvé
            </h1>
            <p className="text-muted-foreground mb-8">
              Ce produit n'existe pas ou a été supprimé.
            </p>
            <Button asChild variant="gold">
              <Link to="/boutique">Retour à la boutique</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: "Ajouté au panier !",
      description: `${product.name} a été ajouté à votre panier.`,
    });
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Lien copié !",
        description: "Le lien du produit a été copié dans le presse-papier.",
      });
    }
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <>
      <Helmet>
        <title>{product.name} | FR LEY Studios</title>
        <meta name="description" content={product.longDescription} />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-28 pb-20">
          <div className="container-custom">
            {/* Breadcrumb */}
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour
            </button>

            {/* Product Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
              {/* Image */}
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden bg-card border border-border">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {product.badge && (
                  <span className="absolute top-6 left-6 px-4 py-2 bg-primary text-primary-foreground text-sm font-bold rounded-full">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="flex flex-col">
                <div className="flex-1">
                  <span className="text-primary font-medium text-sm tracking-wider uppercase mb-2 block">
                    {product.category}
                  </span>
                  <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                    {product.name}
                  </h1>

                  {/* Rating */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${
                            i < Math.floor(product.rating)
                              ? "text-primary fill-primary"
                              : "text-muted"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-muted-foreground">
                      {product.rating} ({product.reviews} avis)
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-4 mb-6">
                    <span className="font-display text-4xl font-bold text-foreground">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xl text-muted-foreground line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                    {product.originalPrice && (
                      <span className="px-3 py-1 bg-green-500/10 text-green-500 text-sm font-medium rounded-full">
                        Économisez {formatPrice(product.originalPrice - product.price)}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                    {product.longDescription}
                  </p>

                  {/* Features */}
                  <div className="mb-8">
                    <h3 className="font-semibold text-foreground mb-4">
                      Caractéristiques
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {product.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-2 text-muted-foreground"
                        >
                          <Check className="h-4 w-4 text-primary flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-4">
                  <Button
                    variant="gold"
                    size="xl"
                    className="w-full"
                    onClick={handleAddToCart}
                  >
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Ajouter au panier — {formatPrice(product.price)}
                  </Button>

                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={handleShare}
                    >
                      <Share2 className="mr-2 h-4 w-4" />
                      Partager
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Heart className="mr-2 h-4 w-4" />
                      Favoris
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Details Tabs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
              <div className="bg-card rounded-2xl p-8 border border-border">
                <h3 className="font-display text-xl font-semibold mb-6">
                  Ce qui est inclus
                </h3>
                <ul className="space-y-3">
                  {product.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-muted-foreground"
                    >
                      <Download className="h-4 w-4 text-primary flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-card rounded-2xl p-8 border border-border">
                <h3 className="font-display text-xl font-semibold mb-6">
                  Compatibilité
                </h3>
                <ul className="space-y-3">
                  {product.compatibility.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-muted-foreground"
                    >
                      <Check className="h-4 w-4 text-primary flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mb-8">
                  Produits similaires
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedProducts.map((relatedProduct) => (
                    <Link
                      key={relatedProduct.id}
                      to={`/produit/${relatedProduct.id}`}
                      className="group"
                    >
                      <div className="bg-card rounded-2xl overflow-hidden border border-border card-hover">
                        <div className="aspect-[4/5] overflow-hidden">
                          <img
                            src={relatedProduct.image}
                            alt={relatedProduct.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        </div>
                        <div className="p-5">
                          <span className="text-xs font-medium text-primary uppercase tracking-wider">
                            {relatedProduct.category}
                          </span>
                          <h3 className="font-display text-lg font-semibold text-foreground mt-1 group-hover:text-primary transition-colors">
                            {relatedProduct.name}
                          </h3>
                          <div className="flex items-center gap-2 mt-3">
                            <span className="font-display text-xl font-bold">
                              {formatPrice(relatedProduct.price)}
                            </span>
                            {relatedProduct.originalPrice && (
                              <span className="text-sm text-muted-foreground line-through">
                                {formatPrice(relatedProduct.originalPrice)}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Product;

