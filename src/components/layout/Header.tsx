import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Menu, X, MessageCircle, DollarSign, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import logo from "@/assets/logo.jpeg";

const PHONE_NUMBER = "9293694781";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { totalItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Accueil", path: "/" },
    { name: "Boutique", path: "/boutique" },
    { name: "À propos", path: "/a-propos" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-card"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={logo}
              alt="FR LEY Studios"
              className="h-12 w-12 rounded-full object-cover ring-2 ring-primary/30 group-hover:ring-primary transition-all duration-300"
            />
            <span className="font-display text-xl font-semibold text-foreground hidden sm:block">
              FR LEY <span className="text-primary">Studios</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative font-medium text-sm tracking-wide transition-colors duration-300 ${
                  isActive(link.path)
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* WhatsApp Button */}
            <a
              href={`https://wa.me/${PHONE_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-3 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium text-sm transition-colors duration-300"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
            <a
              href={`https://wa.me/${PHONE_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden p-2 text-green-500 hover:text-green-400 transition-colors duration-300"
              title="WhatsApp"
            >
              <MessageCircle className="h-5 w-5" />
            </a>

            {/* Zelle Button */}
            <a
              href={`mailto:?subject=Paiement%20Zelle&body=Envoyez%20votre%20paiement%20Zelle%20au%20${PHONE_NUMBER}`}
              className="hidden sm:flex items-center gap-2 px-3 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium text-sm transition-colors duration-300"
            >
              <DollarSign className="h-4 w-4" />
              <span>Zelle</span>
            </a>
            <a
              href={`mailto:?subject=Paiement%20Zelle&body=Envoyez%20votre%20paiement%20Zelle%20au%20${PHONE_NUMBER}`}
              className="sm:hidden p-2 text-purple-500 hover:text-purple-400 transition-colors duration-300"
              title={`Zelle: ${PHONE_NUMBER}`}
            >
              <DollarSign className="h-5 w-5" />
            </a>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-3 py-2 bg-card hover:bg-secondary text-foreground rounded-lg font-medium text-sm transition-colors duration-300 border border-border"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">Panier</span>
              <span className="flex items-center justify-center h-5 w-5 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                {totalItems}
              </span>
            </button>

            {/* Admin Button */}
            <Link
              to="/admin"
              className="hidden sm:flex items-center gap-2 px-3 py-2 bg-secondary hover:bg-secondary/80 text-foreground rounded-lg font-medium text-sm transition-colors duration-300"
            >
              <Settings className="h-4 w-4" />
              <span>Admin</span>
            </Link>
            <Link
              to="/admin"
              className="sm:hidden p-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
              title="Administration"
            >
              <Settings className="h-5 w-5" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-300 md:hidden"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 bg-background/98 backdrop-blur-lg border-b border-border animate-fade-in">
            <div className="container-custom py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block py-3 font-medium text-lg transition-colors duration-300 ${
                    isActive(link.path)
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex gap-4 mt-4">
                <a
                  href={`https://wa.me/${PHONE_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </a>
                <a
                  href={`mailto:?subject=Paiement%20Zelle&body=Envoyez%20votre%20paiement%20Zelle%20au%20${PHONE_NUMBER}`}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium transition-colors"
                >
                  <DollarSign className="h-5 w-5" />
                  Zelle
                </a>
              </div>
              <Link
                to="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-3 bg-secondary hover:bg-secondary/80 text-foreground rounded-lg font-medium transition-colors mt-2"
              >
                <Settings className="h-5 w-5" />
                Administration
              </Link>
              <Button variant="gold" className="w-full mt-2" asChild>
                <Link to="/boutique">Découvrir la boutique</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
