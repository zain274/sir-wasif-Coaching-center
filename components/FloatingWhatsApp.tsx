import { WhatsApp } from "./Icons";
import { waLink } from "@/lib/site";

export default function FloatingWhatsApp() {
  return (
    <a
      className="wa-float"
      href={waLink("Assalam o Alaikum! I want to know about admission.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <WhatsApp size={30} />
    </a>
  );
}
