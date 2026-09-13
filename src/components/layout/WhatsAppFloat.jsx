import { useChurch } from "../../lib/useChurch";
import WhatsAppIcon from "./WhatsAppIcon";

export default function WhatsAppFloat() {
  const { whatsappLink } = useChurch();
  return (
    <a
      className="wa-float"
      href={whatsappLink("Hello Living Faith Church Iworoko, I'd like to make an enquiry.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon size={26} />
      <span className="wa-float-tip">Chat with us</span>
    </a>
  );
}
