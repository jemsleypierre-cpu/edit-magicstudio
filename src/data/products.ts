import portfolio1 from "@/assets/portfolio-1.jpeg";
import portfolio2 from "@/assets/portfolio-2.jpeg";
import portfolio3 from "@/assets/portfolio-3.jpeg";
import portfolio4 from "@/assets/portfolio-4.jpeg";
import portfolio5 from "@/assets/portfolio-5.jpeg";
import portfolio6 from "@/assets/portfolio-6.jpeg";

export interface Product {
  id: number;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  badge?: string;
  features: string[];
  includes: string[];
  compatibility: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Pack Cinematic Pro",
    description: "50 LUTs cinéma professionnelles",
    longDescription: "Transformez vos vidéos avec notre collection de 50 LUTs cinématiques professionnelles. Inspirées des plus grands films hollywoodiens, ces LUTs apportent instantanément un look cinématographique à vos créations. Parfait pour les vidéastes, créateurs de contenu et professionnels de l'audiovisuel.",
    price: 49,
    originalPrice: 69,
    image: portfolio1,
    category: "luts",
    rating: 5,
    reviews: 127,
    badge: "Best-seller",
    features: [
      "50 LUTs uniques",
      "Compatible 4K et 8K",
      "Rendu professionnel",
      "Facile à utiliser",
    ],
    includes: [
      "50 fichiers .cube",
      "Guide d'installation PDF",
      "Tutoriel vidéo",
      "Support prioritaire",
    ],
    compatibility: [
      "DaVinci Resolve",
      "Adobe Premiere Pro",
      "Final Cut Pro",
      "After Effects",
    ],
  },
  {
    id: 2,
    name: "Portrait Essentials",
    description: "25 Presets Lightroom portrait",
    longDescription: "Sublimez vos portraits avec notre collection de 25 presets Lightroom spécialement conçus pour la photographie de portrait. Des tons naturels aux ambiances plus artistiques, ces presets s'adaptent à tous les styles et types de peau.",
    price: 29,
    image: portfolio2,
    category: "presets",
    rating: 5,
    reviews: 89,
    badge: "Nouveau",
    features: [
      "25 presets uniques",
      "Adapté tous types de peau",
      "Tons naturels",
      "Personnalisable",
    ],
    includes: [
      "25 fichiers .xmp",
      "25 fichiers .dng",
      "Guide d'utilisation",
      "Accès mises à jour",
    ],
    compatibility: [
      "Lightroom Classic",
      "Lightroom CC",
      "Lightroom Mobile",
      "Camera Raw",
    ],
  },
  {
    id: 3,
    name: "Retouche Pro Actions",
    description: "30 Actions Photoshop",
    longDescription: "Gagnez des heures de travail avec notre pack de 30 actions Photoshop professionnelles. De la retouche peau à l'amélioration des couleurs, en passant par les effets créatifs, ces actions automatisent vos tâches répétitives tout en maintenant un résultat de qualité studio.",
    price: 39,
    image: portfolio3,
    category: "actions",
    rating: 4.8,
    reviews: 64,
    features: [
      "30 actions professionnelles",
      "Non destructif",
      "Calques organisés",
      "Résultats ajustables",
    ],
    includes: [
      "30 fichiers .atn",
      "Manuel d'utilisation",
      "Fichiers exemples",
      "Support email",
    ],
    compatibility: [
      "Photoshop CC 2020+",
      "Photoshop CS6",
    ],
  },
  {
    id: 4,
    name: "Bundle Créateur",
    description: "Pack complet LUTs + Presets",
    longDescription: "Le pack ultime pour les créateurs polyvalents ! Combinez la puissance de nos LUTs cinématiques avec nos presets photo pour un workflow complet. Idéal pour les créateurs qui travaillent aussi bien en photo qu'en vidéo.",
    price: 79,
    originalPrice: 119,
    image: portfolio4,
    category: "bundles",
    rating: 5,
    reviews: 156,
    badge: "-30%",
    features: [
      "50 LUTs + 25 Presets",
      "Économisez $40",
      "Workflow complet",
      "Mises à jour incluses",
    ],
    includes: [
      "Pack Cinematic Pro complet",
      "Portrait Essentials complet",
      "Bonus exclusifs",
      "Support VIP",
    ],
    compatibility: [
      "Tous logiciels compatibles",
      "Photo et Vidéo",
    ],
  },
  {
    id: 5,
    name: "Moody Film LUTs",
    description: "20 LUTs ambiance film",
    longDescription: "Créez des ambiances uniques avec notre collection de 20 LUTs inspirées du cinéma d'auteur. Des tons désaturés aux contrastes dramatiques, ces LUTs apportent une touche artistique distinctive à vos projets vidéo.",
    price: 35,
    image: portfolio5,
    category: "luts",
    rating: 4.9,
    reviews: 78,
    features: [
      "20 LUTs artistiques",
      "Ambiances uniques",
      "Style cinéma d'auteur",
      "Rendu film argentique",
    ],
    includes: [
      "20 fichiers .cube",
      "Aperçus avant/après",
      "Guide créatif",
      "Mises à jour gratuites",
    ],
    compatibility: [
      "DaVinci Resolve",
      "Adobe Premiere Pro",
      "Final Cut Pro",
      "After Effects",
    ],
  },
  {
    id: 6,
    name: "Skin Retouch Kit",
    description: "15 Actions retouche peau",
    longDescription: "Obtenez une peau parfaite en quelques clics avec notre kit de 15 actions dédiées à la retouche peau. Du lissage subtil à la correction des imperfections, ces actions préservent la texture naturelle tout en sublimant le teint.",
    price: 25,
    image: portfolio6,
    category: "actions",
    rating: 4.8,
    reviews: 52,
    features: [
      "15 actions spécialisées",
      "Texture préservée",
      "Résultat naturel",
      "Adapté haute résolution",
    ],
    includes: [
      "15 fichiers .atn",
      "Tutoriel retouche",
      "Fichiers pratique",
      "Support inclus",
    ],
    compatibility: [
      "Photoshop CC 2019+",
      "Photoshop CS6",
    ],
  },
];

export const categories = [
  { id: "all", name: "Tous", count: products.length },
  { id: "luts", name: "LUTs", count: products.filter(p => p.category === "luts").length },
  { id: "presets", name: "Presets", count: products.filter(p => p.category === "presets").length },
  { id: "actions", name: "Actions", count: products.filter(p => p.category === "actions").length },
  { id: "bundles", name: "Bundles", count: products.filter(p => p.category === "bundles").length },
];

export const getProductById = (id: number): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === "all") return products;
  return products.filter(p => p.category === category);
};

