import Section from "./Section";
import ProjectCard from "./ProjectCard";
import { projects } from "../data";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="My work" title={<>Featured <span className="gt">Projects</span></>}>
      <div className="grid gap-6">
        {projects.map((p, i) => <ProjectCard key={p.title} p={p} reverse={i % 2 === 1} />)}
      </div>
    </Section>
  );
}
