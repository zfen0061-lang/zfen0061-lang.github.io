import Link from 'next/link';
import { Intro } from '../components/projects';

export default function NotFound() {
  return <Intro label="404" title="Page not found"><Link prefetch={false} className="button primary" href="/">Go home</Link></Intro>;
}
