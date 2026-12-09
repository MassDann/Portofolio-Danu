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

const TAB_TITLES: Record<string, string> = {
  'simain-kemenperin': 'SIMAIN Kemenperin',
  'trash-point-web-app': 'Trash Point',
  'prediksi-bmi-machine-learning': 'Prediksi Kategori BMI',
  'infrastruktur-datacenter-lan': 'Infrastruktur & Data Center',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: 'Halaman Tidak Ditemukan' };
  }

  return {
    title: TAB_TITLES[project.slug] ?? project.copy.id.title,
    description: project.copy.id.summary,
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
