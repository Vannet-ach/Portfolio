import type { ReactNode } from "react";

interface Props {
  id: string;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
}

export default function Section({ id, eyebrow, title, children }: Props) {
  return (
    <section id={id} className="border-t border-line py-16">
      <div className="eye">{eyebrow}</div>
      <h2 className="mb-6 mt-1 text-3xl font-bold">{title}</h2>
      {children}
    </section>
  );
}
