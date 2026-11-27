import Section from "./Section";
import { profile as p } from "../data";

const items = [
  { label: "Email", value: p.email, href: `mailto:${p.email}` },
  { label: "Phone", value: p.phone, href: `tel:${p.phone.replace(/[^+\d]/g, "")}` },
  { label: "GitHub", value: p.githubLabel, href: p.github },
  { label: "Location", value: p.location },
];

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title={<>Let’s <span className="gt">work together</span></>}>
      <p className="mb-5 text-mut">I’m looking for my first frontend role — say hello.</p>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map(({ label, value, href }) => (
          <div key={label} className="card">
            <small className="text-xs font-semibold uppercase tracking-widest text-brand-a">{label}</small>
            <div className="mt-1 break-words">
              {href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{value}</a> : value}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
