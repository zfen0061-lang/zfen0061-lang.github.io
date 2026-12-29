import { ProjectArticle, projectMetadata, projectParams, type PageProps } from '../../../../views/article';

export const dynamicParams = false;
export function generateStaticParams() { return projectParams(); }
export async function generateMetadata({params}: PageProps) {
  return projectMetadata('en', (await params).slug);
}
export default async function Detail({params}: PageProps) {
  return <ProjectArticle lang="en" slug={(await params).slug}/>;
}
