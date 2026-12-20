import Image from "next/image";
import Link from "next/link";
import { categoryLabel, type Project } from "@/data/projects";

export function ProjectCard({
  project,
  sizes,
  className = "",
}: {
  project: Project;
  sizes: string; // how wide the card renders, so next/image picks the right file
  className?: string;
}) {
  return (
    <Link href={`/work/${project.slug}`} className={`group reveal block ${className}`}>
      <Image
        src={project.cover.src}
        alt={project.cover.alt}
        placeholder="blur"
        sizes={sizes}
        className="h-auto w-full transition-opacity duration-180 ease-out group-hover:opacity-85"
      />
      <h3 className="mt-4 font-display text-headline-sm">{project.title}</h3>
      <p className="eyebrow mt-1">
        {categoryLabel[project.category]} · {project.location}
      </p>
    </Link>
  );
}
