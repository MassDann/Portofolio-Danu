import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  PROJECTS,
  getAdjacentProject,
  getProjectBySlug,
} from '@/content/projects';
import { ProjectDetailView } from '@/components/views/ProjectDetailView';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: 'Not Found' };
  }

  return {
    title: project.copy.en.title,
    description: project.copy.en.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getAdjacentProject(project.slug);

  return <ProjectDetailView project={project} nextProject={nextProject} />;
}
