import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Upload,
  Download,
  Plus,
  Trash2,
  Edit,
  Save,
  X,
  ArrowLeft,
  Lock,
  Mail,
  LogOut,
  Eye,
  EyeOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/currency";

// Admin credentials
const ADMIN_EMAIL = "jemsleypierre@gmail.com";
const ADMIN_ACCESS_CODE = "FRLEY2026";

// Types
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  badge?: string;
  features?: string[];
}

// Initial products from the store
const getInitialProducts = (): Product[] => {
  const stored = localStorage.getItem("admin_products");
  if (stored) {
    return JSON.parse(stored);
  }
  return [
    {
      id: 1,
      name: "Pack Cinematic Pro",
      description: "50 LUTs cinéma professionnelles",
      price: 49,
      originalPrice: 69,
      image: "/placeholder.svg",
      category: "luts",
      rating: 5,
      reviews: 127,
      badge: "Best-seller",
    },
    {
      id: 2,
      name: "Portrait Essentials",
      description: "30 presets portrait haute qualité",
      price: 29,
      image: "/placeholder.svg",
      category: "presets",
      rating: 5,
      reviews: 89,
    },
    {
      id: 3,
      name: "Retouche Pro Actions",
      description: "25 actions Photoshop professionnelles",
      price: 39,
      image: "/placeholder.svg",
      category: "actions",
      rating: 4,
      reviews: 64,
    },
    {
      id: 4,
      name: "Bundle Créateur",
      description: "Pack complet pour créateurs",
      price: 79,
      originalPrice: 119,
      image: "/placeholder.svg",
      category: "bundles",
      rating: 5,
      reviews: 203,
      badge: "Promo",
    },
    {
      id: 5,
      name: "Moody Film LUTs",
      description: "20 LUTs ambiance film",
      price: 35,
      image: "/placeholder.svg",
      category: "luts",
      rating: 4,
      reviews: 45,
    },
    {
      id: 6,
      name: "Skin Retouch Kit",
      description: "Kit complet retouche peau",
      price: 25,
      image: "/placeholder.svg",
      category: "actions",
      rating: 5,
      reviews: 78,
    },
  ];
};

const categories = [
  { value: "luts", label: "LUTs" },
  { value: "presets", label: "Presets" },
  { value: "actions", label: "Actions" },
  { value: "bundles", label: "Bundles" },
  { value: "overlays", label: "Overlays" },
  { value: "templates", label: "Templates" },
];

const AdminDashboard = () => {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginCode, setLoginCode] = useState("");
  const [loginError, setLoginError] = useState("");
  const [showCode, setShowCode] = useState(false);

  // Check if already logged in
  useEffect(() => {
    const session = localStorage.getItem("admin_session");
    if (session === "authenticated") {
      setIsAuthenticated(true);
    }
  }, []);

  // Handle login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    if (loginEmail.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
      setLoginError("Email incorrect");
      return;
    }

    if (loginCode !== ADMIN_ACCESS_CODE) {
      setLoginError("Code d'accès incorrect");
      return;
    }

    localStorage.setItem("admin_session", "authenticated");
    setIsAuthenticated(true);
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("admin_session");
    setIsAuthenticated(false);
    setLoginEmail("");
    setLoginCode("");
  };

  const [products, setProducts] = useState<Product[]>(getInitialProducts);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: "",
    description: "",
    price: 0,
    category: "luts",
    rating: 5,
    reviews: 0,
    image: "/placeholder.svg",
  });

  // Save products to localStorage
  const saveProducts = (updatedProducts: Product[]) => {
    localStorage.setItem("admin_products", JSON.stringify(updatedProducts));
    setProducts(updatedProducts);
  };

  // Add new product
  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price) {
      alert("Veuillez remplir le nom et le prix du produit");
      return;
    }

    const product: Product = {
      id: Date.now(),
      name: newProduct.name || "",
      description: newProduct.description || "",
      price: newProduct.price || 0,
      originalPrice: newProduct.originalPrice,
      image: newProduct.image || "/placeholder.svg",
      category: newProduct.category || "luts",
      rating: newProduct.rating || 5,
      reviews: newProduct.reviews || 0,
      badge: newProduct.badge,
      features: newProduct.features,
    };

    saveProducts([...products, product]);
    setNewProduct({
      name: "",
      description: "",
      price: 0,
      category: "luts",
      rating: 5,
      reviews: 0,
      image: "/placeholder.svg",
    });
    setIsAddingNew(false);
  };

  // Update product
  const handleUpdateProduct = () => {
    if (!editingProduct) return;

    const updatedProducts = products.map((p) =>
      p.id === editingProduct.id ? editingProduct : p
    );
    saveProducts(updatedProducts);
    setEditingProduct(null);
  };

  // Delete product
  const handleDeleteProduct = (id: number) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) {
      saveProducts(products.filter((p) => p.id !== id));
    }
  };

  // Export products as JSON
  const handleExportProducts = () => {
    const dataStr = JSON.stringify(products, null, 2);
    const dataUri =
      "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", "products.json");
    linkElement.click();
  };

  // Import products from JSON
  const handleImportProducts = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedProducts = JSON.parse(e.target?.result as string);
        if (Array.isArray(importedProducts)) {
          saveProducts(importedProducts);
          alert(`${importedProducts.length} produits importés avec succès !`);
        }
      } catch (error) {
        alert("Erreur lors de l'import du fichier JSON");
      }
    };
    reader.readAsText(file);
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-2xl p-8 border border-border shadow-xl">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-4">
                <Lock className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-2xl font-display font-bold text-foreground">
                Administration
              </h1>
              <p className="text-muted-foreground mt-2">
                Connectez-vous pour gérer votre boutique
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email administrateur
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="votre@email.com"
                    className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Code d'accès
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <input
                    type={showCode ? "text" : "password"}
                    value={loginCode}
                    onChange={(e) => setLoginCode(e.target.value)}
                    placeholder="Entrez votre code"
                    className="w-full pl-10 pr-12 py-3 bg-background border border-border rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowCode(!showCode)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showCode ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 text-sm text-center">
                  {loginError}
                </div>
              )}

              <Button type="submit" variant="gold" className="w-full py-3 gap-2">
                <Lock className="h-4 w-4" />
                Se connecter
              </Button>
            </form>

            <div className="mt-6 text-center">
              <Link
                to="/"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                ← Retour à la boutique
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="p-2 bg-card rounded-lg border border-border hover:border-primary transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
                Administration
              </h1>
              <p className="text-muted-foreground">
                Connecté: {ADMIN_EMAIL}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="gap-2 text-red-500 hover:text-red-400 hover:border-red-500"
            >
              <LogOut className="h-4 w-4" />
              Déconnexion
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportProducts}
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              Exporter
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="gap-2"
            >
              <Upload className="h-4 w-4" />
              Importer
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImportProducts}
              className="hidden"
            />
            <Button
              variant="gold"
              size="sm"
              onClick={() => setIsAddingNew(true)}
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              Nouveau produit
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/20 rounded-lg">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {products.length}
                </p>
                <p className="text-sm text-muted-foreground">Produits</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/20 rounded-lg">
                <Package className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {categories.length}
                </p>
                <p className="text-sm text-muted-foreground">Catégories</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Package className="h-5 w-5 text-purple-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {products.filter((p) => p.badge).length}
                </p>
                <p className="text-sm text-muted-foreground">En promo</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-500/20 rounded-lg">
                <Package className="h-5 w-5 text-orange-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {products.reduce((acc, p) => acc + p.reviews, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Avis</p>
              </div>
            </div>
          </div>
        </div>

        {/* Add New Product Modal */}
        {isAddingNew && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-card rounded-2xl p-6 w-full max-w-md border border-border max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-foreground">
                  Nouveau produit
                </h2>
                <button
                  onClick={() => setIsAddingNew(false)}
                  className="p-2 hover:bg-secondary rounded-lg transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Nom *
                  </label>
                  <input
                    type="text"
                    value={newProduct.name}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, name: e.target.value })
                    }
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Description
                  </label>
                  <textarea
                    value={newProduct.description}
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        description: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:border-primary focus:outline-none"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                      Prix *
                    </label>
                    <input
                      type="number"
                      value={newProduct.price}
                      onChange={(e) =>
                        setNewProduct({
                          ...newProduct,
                          price: Number(e.target.value),
                        })
                      }
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                      Prix original
                    </label>
                    <input
                      type="number"
                      value={newProduct.originalPrice || ""}
                      onChange={(e) =>
                        setNewProduct({
                          ...newProduct,
                          originalPrice: e.target.value
                            ? Number(e.target.value)
                            : undefined,
                        })
                      }
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Catégorie
                  </label>
                  <select
                    value={newProduct.category}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, category: e.target.value })
                    }
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:border-primary focus:outline-none"
                  >
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Badge (optionnel)
                  </label>
                  <input
                    type="text"
                    value={newProduct.badge || ""}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, badge: e.target.value })
                    }
                    placeholder="Ex: Best-seller, Promo, Nouveau"
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    URL de l'image
                  </label>
                  <input
                    type="text"
                    value={newProduct.image}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, image: e.target.value })
                    }
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setIsAddingNew(false)}
                >
                  Annuler
                </Button>
                <Button
                  variant="gold"
                  className="flex-1 gap-2"
                  onClick={handleAddProduct}
                >
                  <Plus className="h-4 w-4" />
                  Ajouter
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Edit Product Modal */}
        {editingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-card rounded-2xl p-6 w-full max-w-md border border-border max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-foreground">
                  Modifier le produit
                </h2>
                <button
                  onClick={() => setEditingProduct(null)}
                  className="p-2 hover:bg-secondary rounded-lg transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Nom
                  </label>
                  <input
                    type="text"
                    value={editingProduct.name}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        name: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Description
                  </label>
                  <textarea
                    value={editingProduct.description}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        description: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:border-primary focus:outline-none"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                      Prix
                    </label>
                    <input
                      type="number"
                      value={editingProduct.price}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          price: Number(e.target.value),
                        })
                      }
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                      Prix original
                    </label>
                    <input
                      type="number"
                      value={editingProduct.originalPrice || ""}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          originalPrice: e.target.value
                            ? Number(e.target.value)
                            : undefined,
                        })
                      }
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Catégorie
                  </label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        category: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:border-primary focus:outline-none"
                  >
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Badge
                  </label>
                  <input
                    type="text"
                    value={editingProduct.badge || ""}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        badge: e.target.value,
                      })
                    }
                    placeholder="Ex: Best-seller, Promo, Nouveau"
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    URL de l'image
                  </label>
                  <input
                    type="text"
                    value={editingProduct.image}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        image: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setEditingProduct(null)}
                >
                  Annuler
                </Button>
                <Button
                  variant="gold"
                  className="flex-1 gap-2"
                  onClick={handleUpdateProduct}
                >
                  <Save className="h-4 w-4" />
                  Sauvegarder
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Products List */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="p-4 border-b border-border">
            <h2 className="font-semibold text-foreground">
              Liste des produits
            </h2>
          </div>

          <div className="divide-y divide-border">
            {products.map((product) => (
              <div
                key={product.id}
                className="p-4 flex items-center gap-4 hover:bg-secondary/30 transition-colors"
              >
                <div className="w-16 h-16 rounded-lg bg-secondary overflow-hidden flex-shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-foreground truncate">
                      {product.name}
                    </h3>
                    {product.badge && (
                      <span className="px-2 py-0.5 text-xs bg-primary/20 text-primary rounded-full">
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground truncate">
                    {product.description}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-primary font-semibold">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                    <span className="text-xs text-muted-foreground">
                      • {product.category}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditingProduct(product)}
                    className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                    title="Modifier"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteProduct(product.id)}
                    className="p-2 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                    title="Supprimer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {products.length === 0 && (
            <div className="p-12 text-center">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Aucun produit</p>
              <Button
                variant="gold"
                className="mt-4 gap-2"
                onClick={() => setIsAddingNew(true)}
              >
                <Plus className="h-4 w-4" />
                Ajouter un produit
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

