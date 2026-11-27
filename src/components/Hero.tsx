import { profile } from "../data";

export default function Hero() {
  return (
    <section id="home" className="grid items-center gap-8 py-16 md:grid-cols-[1.2fr_1fr]">
      <div>
        <div className="eye">{profile.status}</div>
        <h1 className="my-3 text-4xl font-bold leading-tight md:text-6xl">
          I’m <span className="gt">{profile.name}</span>
          <br />
          {profile.role}
        </h1>
        <p className="max-w-md text-mut">{profile.intro}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#projects" className="btn">See my work →</a>
          <a href="#contact" className="btn-o">Get in touch</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-o">GitHub</a>
        </div>
      </div>
      <div className="order-first justify-self-center md:order-none">
        <div className="rounded-full bg-gradient-to-br from-brand-a to-brand-b p-1 shadow-[0_0_60px_#8b5cf688]">
          <div className="grid h-60 w-60 place-items-center rounded-full bg-[radial-gradient(circle_at_30%_30%,#1c2f7a,#0a1230)] text-7xl font-bold md:h-72 md:w-72">
            PV
          </div>
        </div>
      </div>
    </section>
  );
}
