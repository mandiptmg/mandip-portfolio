import SEO from "@/components/common/SEO";
import PageBanner from "@/components/common/PageBanner";
import Contact from "@/components/sections/Contact";
import contact from "@/data/contact.json";

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Contact"
        path="/contact"
        description="Get in touch with Mandip Tamang, a front-end and full-stack developer specializing in React and TypeScript web applications, websites, performance and accessibility projects."
      />
      <PageBanner
        eyebrow={contact.eyebrow}
        title={contact.title}
        intro={contact.intro}
      />
      <Contact showHeading={false} />
    </>
  );
}
