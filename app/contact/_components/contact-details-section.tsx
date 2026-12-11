import { Wrap } from "@/components/section";
import { ContactForm } from "@/components/contact/contact-form";

export function ContactDetailsSection() {
  return (
    <Wrap className="pt-14 md:pt-14">
      <div className="grid gap-14 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Let's talk</h2>
          <p>hello@intera.dev</p>
          <p className="text-mute">Indonesia</p>
          <p className="text-sm text-mute">
            Instagram · LinkedIn · Dribbble · GitHub
          </p>
        </div>
        <ContactForm />
      </div>
    </Wrap>
  );
}
