import { About } from '../../../views/profile';
import { pageInfo } from '../../../views/info';

export const metadata = pageInfo('zh', 'about');
export default function Page() {
  return <About lang="zh"/>;
}
