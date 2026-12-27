import { BoxesLinkedIcon} from "lucide-react";
import { SiGithub,SiWhatsapp} from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";

const message = "Hey Zaib! I came across your portfolio and would love to discuss an opportunity with you."

export const socials = [
  { icon: SiGithub, label: "GitHub", href: "https://github.com/zaibworks" },
  { icon: FaLinkedinIn, label: "LinkedIn", href: "https://www.linkedin.com/in/m0hammadzaib" },
  { icon: SiWhatsapp, label: "WhatsApp",  href:`https://wa.me/917991227271?text=${encodeURIComponent(message)}` },
];