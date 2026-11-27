import Section from "./Section";
import { profile } from "../data";

const stats = [
  ["3 yrs", "CS Degree"],
  ["3", "Projects"],
  ["Open", "To Work"],
];

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title={<>Turning ideas into <span className="gt">digital reality</span></>}>
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="space-y-4 text-mut">
          {profile.about.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="grid grid-cols-3 gap-3">
          {stats.map(([n, l]) => (
            <div key={l} className="card p-3 text-center">
              <b className="gt block text-xl">{n}</b>
              <span className="text-xs text-mut">{l}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
