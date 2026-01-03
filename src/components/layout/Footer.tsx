import { Link } from "react-router-dom";
import { Instagram, Youtube, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import logo from "@/assets/logo.jpeg";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Inscription réussie !",
        description: "Vous recevrez bientôt nos dernières nouveautés.",
      });
      setEmail("");
    }
  };

  const footerLinks = {
    navigation: [
      { name: "Accueil", path: "/" },
      { name: "Boutique", path: "/boutique" },
      { name: "À propos", path: "/a-propos" },
      { name: "Contact", path: "/contact" },
    ],
    legal: [
      { name: "CGV", path: "/cgv" },
      { name: "Politique de confidentialité", path: "/confidentialite" },
      { name: "Mentions légales", path: "/mentions-legales" },
      { name: "FAQ", path: "/faq" },
    ],
    products: [
      { name: "LUTs Color", path: "/boutique?category=luts" },
      { name: "Presets Photo", path: "/boutique?category=presets" },
      { name: "Actions Photoshop", path: "/boutique?category=actions" },
      { name: "Bundles", path: "/boutique?category=bundles" },
    ],
  };

  return (
    <footer className="bg-card border-t border-border">
      {/* Newsletter Section */}
      <div className="border-b border-border">
        <div className="container-custom py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Rejoignez notre <span className="text-primary">communauté</span>
            </h3>
            <p className="text-muted-foreground mb-8">
              Recevez nos dernières nouveautés, tutoriels exclusifs et offres
              spéciales directement dans votre boîte mail.
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre email"
                required
                className="flex-1 px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
              />
              <Button type="submit" variant="gold">
                S'inscrire
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img
                src={logo}
                alt="FR LEY Studios"
                className="h-14 w-14 rounded-full object-cover ring-2 ring-primary/30"
              />
              <span className="font-display text-2xl font-semibold">
                FR LEY <span className="text-primary">Studios</span>
              </span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Sublimez vos créations avec nos LUTs, Presets et Actions
              professionnels. Conçus par des créateurs, pour les créateurs.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/frleystudios"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-muted rounded-lg text-muted-foreground hover:text-primary hover:bg-muted/80 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com/@frleystudios"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-muted rounded-lg text-muted-foreground hover:text-primary hover:bg-muted/80 transition-all duration-300"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href="mailto:contact@frleystudios.com"
                className="p-2 bg-muted rounded-lg text-muted-foreground hover:text-primary hover:bg-muted/80 transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Navigation</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Produits</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Légal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} FR LEY Studios. Tous droits réservés.
          </p>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <MapPin className="h-4 w-4" />
            <span>Haïti, Cap-Haïtien</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
