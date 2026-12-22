import Breadcrumb from "@/components/ui/Breadcrumb";
import ContactForm from "./ContactForm";
import "@/features/contact/contact.css";

export default function ContactHero() {
  return (
    <section className="container ct-hero">
      <Breadcrumb current="Contact" />
      <div className="ct-two ct-intro">
        <h1 data-split>
          Let&apos;s make it{" "}
          <br />
          happen
        </h1>
        <div>
          <p className="ct-lead" data-reveal>
            Have questions? We&apos;ve got the answers! Here, you&apos;ll find clear and concise information <span className="hl">about our services, process, and what to expect when working with us. If you need more details, feel free to reach out!</span>
          </p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
