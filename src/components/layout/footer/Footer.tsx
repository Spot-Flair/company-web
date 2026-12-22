import FooterFull from "./FooterFull";
import FooterMinimal from "./FooterMinimal";

export default function Footer({ variant = "full" }: { variant?: "full" | "minimal" }) {
  return variant === "full" ? <FooterFull /> : <FooterMinimal />;
}
