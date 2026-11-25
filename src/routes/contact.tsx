import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Linkedin, Mail, Phone } from "lucide-react";
import { SectionLayout, pageHead } from "@/components/SectionLayout";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead("/contact", "Contact | Riya Khede, Aspiring PR Professional", "Get in touch with Riya Khede about Public Relations, brand communication and content strategy opportunities — by email, phone or LinkedIn."),
  component: Contact,
});

const channels = [
  { label: "Email", value: "riyakhede522399@gmail.com", href: "mailto:riyakhede522399@gmail.com", Icon: Mail },
  { label: "Phone", value: "+91 9171144244", href: "tel:+919171144244", Icon: Phone },
  {
    label: "LinkedIn",
    value: "in/riya-khede",
    href: "https://www.linkedin.com/in/riya-khede-2032212a7",
    Icon: Linkedin,
    external: true,
  },
];

function Contact() {
  return (
    <SectionLayout face={6} headline={<>Good conversations <em>start somewhere.</em></>}>
      <p className="max-w-xl text-lg leading-relaxed">
        Have an opportunity, a creative idea or a story worth discussing? I'd love to connect.
      </p>
      <ul className="mt-12 divide-y divide-ink/15 border-y border-ink/15">
        {channels.map(({ label, value, href, Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center justify-between gap-6 py-7"
            >
              <span className="flex items-center gap-5">
                <span className="flex size-12 items-center justify-center rounded-full border border-ink/20 transition-colors group-hover:bg-ink group-hover:text-paper">
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="eyebrow block text-muted-foreground">{label}</span>
                  <span className="mt-1 block break-words font-serif text-[1.35rem] leading-tight sm:text-4xl">{value}</span>
                </span>
              </span>
              <ArrowUpRight className="size-6 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </li>
        ))}
      </ul>
    </SectionLayout>
  );
}
