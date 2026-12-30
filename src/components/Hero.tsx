import { profile } from "../data";

const profileImage = new URL("../image/IMG_9104 (3).jpg", import.meta.url).href;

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
        <div className="rounded-full bg-gradient-to-br from-brand-a to-brand-b p-1 shadow-[0_0_60px_#8b5cf688] transition-shadow duration-300 hover:shadow-[0_0_80px_#8b5cf6aa]">
          <div className="overflow-hidden rounded-full">
            <img
              src={profileImage}
              alt={`Portrait of ${profile.name}`}
              className="h-60 w-60 rounded-full object-cover object-[center_30%] transition duration-300 ease-out motion-reduce:transition-none hover:scale-105 hover:brightness-110 md:h-72 md:w-72"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
