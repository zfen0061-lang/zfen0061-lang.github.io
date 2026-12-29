import { About } from '../../../views/profile';
import { pageInfo } from '../../../views/info';

export const metadata = pageInfo('en', 'about');
export default function Page() {
  return <About lang="en"/>;
}
