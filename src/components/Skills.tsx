import Section from "./Section";
import { skills } from "../data";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="My skills" title={<>Technical Skills &amp; <span className="gt">Expertise</span></>}>
      <div className="grid gap-4 md:grid-cols-3">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="card">
            <h3 className="mb-3 text-lg font-semibold">{group}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((s) => <span key={s} className="chip">{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
