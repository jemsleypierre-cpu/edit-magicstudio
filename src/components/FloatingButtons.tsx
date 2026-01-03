import { MessageCircle, DollarSign } from "lucide-react";

const PHONE_NUMBER = "9293694781";

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* Zelle Button */}
      <a
        href={`mailto:?subject=Paiement%20Zelle%20FR%20LEY%20Studios&body=Envoyez%20votre%20paiement%20Zelle%20au%20${PHONE_NUMBER}`}
        className="flex items-center gap-2 px-4 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        title={`Zelle: ${PHONE_NUMBER}`}
      >
        <DollarSign className="h-5 w-5" />
        <span className="font-medium text-sm">Zelle</span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${PHONE_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        title="Contactez-nous sur WhatsApp"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="font-medium text-sm">WhatsApp</span>
      </a>
    </div>
  );
};

export default FloatingButtons;

