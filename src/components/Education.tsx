import Section from "./Section";
import { education as e } from "../data";

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title={<>My <span className="gt">Background</span></>}>
      <div className="card">
        <div className="text-sm text-mut">{e.years}</div>
        <h3 className="my-1 text-xl font-semibold">{e.school}</h3>
        <div className="text-xs uppercase tracking-widest text-mut">{e.degree}</div>
        <p className="mt-3 text-mut">{e.text}</p>
      </div>
    </Section>
  );
}
