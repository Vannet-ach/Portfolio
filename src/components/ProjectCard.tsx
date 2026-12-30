import type { Project } from "../data";

function Visual({ p }: { p: Project }) {
  const base = "grid min-h-60 place-items-center rounded-xl text-center";
  const hover = "transition duration-300 ease-out motion-reduce:transition-none hover:-translate-y-1 hover:brightness-110 hover:shadow-lg";
  if (p.image) return <img src={p.image} alt={p.title} className={`min-h-60 w-full rounded-xl object-cover ${hover}`} />;
  if (p.visual === "gradient")
    return (
      <div className={`${base} ${hover} bg-gradient-to-br from-[#2f3bff] to-brand-b p-5 text-3xl font-bold shadow-[0_0_40px_#8b5cf655]`}>
        {p.title.replace(" ", "\n").split("\n").map((l) => <span key={l} className="block">{l}</span>)}
      </div>
    );
  if (p.visual === "clothes")
    return (
      <div className={`${base} grid-cols-3 gap-2 bg-[#0d1840] p-2.5 text-sm text-mut`}>
        {[["Dress", "#1a2350"], ["Jacket", "#3a2a22"], ["T-shirt", "#10162e"]].map(([n, c]) => (
          <i key={n} style={{ background: c }} className={`grid min-h-48 w-full place-items-center rounded-lg not-italic ${hover}`}>{n}</i>
        ))}
      </div>
    );
  return <div className={`${base} ${hover} bg-gradient-to-br from-[#e8d8bd] to-[#c49a6c] p-5 text-3xl font-bold text-[#3b2412]`}>{p.title}</div>;
}

export default function ProjectCard({ p, reverse }: { p: Project; reverse: boolean }) {
  return (
    <article className="card grid items-center gap-7 p-5 md:grid-cols-2">
      <div className={reverse ? "md:order-2" : ""}><Visual p={p} /></div>
      <div>
        <div className="text-xs uppercase tracking-widest text-mut">{p.tag}</div>
        <h3 className="mb-2 mt-1 text-2xl font-semibold">{p.title}</h3>
        <p className="text-mut">{p.description}</p>
        <ul className="my-4 space-y-1 text-sm">
          {p.points.map((pt) => (
            <li key={pt} className="relative pl-5 before:absolute before:left-0 before:text-brand-a before:content-['→']">{pt}</li>
          ))}
        </ul>
        <div className="mb-4 flex flex-wrap gap-2">
          {p.stack.map((s) => <span key={s} className="chip">{s}</span>)}
        </div>
        <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-brand-a hover:underline">
          View code on GitHub →
        </a>
      </div>
    </article>
  );
}
