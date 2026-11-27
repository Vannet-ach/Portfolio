import { profile } from "../data";

const links = ["home", "about", "skills", "projects", "education", "contact"];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-10 border-b border-line bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-[60px] max-w-5xl items-center justify-between px-5">
        <a href="#home" className="text-lg font-bold">
          Phat<span className="gt">Vannet</span>
        </a>
        <ul className="hidden gap-6 text-sm text-mut md:flex">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l}`} className="capitalize hover:text-brand-a">{l}</a>
            </li>
          ))}
        </ul>
        <a href={`mailto:${profile.email}`} className="btn">Hire Me</a>
      </div>
    </nav>
  );
}
