import { profile } from "../data";

const links = ["home", "about", "skills", "projects", "education", "contact"];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-10 border-b border-line bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-[60px] max-w-5xl items-center justify-between px-5">
        <a href="#home" className="text-lg font-bold transition-opacity duration-200 hover:opacity-80">
          Phat<span className="gt">Vannet</span>
        </a>
        <ul className="hidden gap-6 text-sm text-mut md:flex">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l}`} className="capitalize transition duration-200 hover:-translate-y-0.5 hover:text-brand-a hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-a">{l}</a>
            </li>
          ))}
        </ul>
        <a href={`mailto:${profile.email}`} className="btn">Hire Me</a>
      </div>
    </nav>
  );
}
