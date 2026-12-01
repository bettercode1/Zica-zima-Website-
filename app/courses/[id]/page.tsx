import { getCourseById, getCourseTabName, zicaCourses, zimaCourses } from '@/lib/courses';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CourseDetailsClient from '@/components/portal/CourseDetailsClient';

export const dynamicParams = false;

export async function generateStaticParams() {
  const allCourses = [...zicaCourses, ...zimaCourses];
  return allCourses.map((course) => ({
    id: course.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const course = getCourseById(id);
  if (!course) return { title: 'Course' };

  return {
    title: getCourseTabName(course),
    description: course.description,
  };
}

export default async function CourseDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const course = getCourseById(resolvedParams.id);

  if (!course) {
    notFound();
  }

  return <CourseDetailsClient course={course} />;
}
