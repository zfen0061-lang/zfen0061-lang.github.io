import { Home } from '../../views/home';
import { pageInfo } from '../../views/info';

export const metadata = pageInfo('zh', 'home');
export default function Page() {
  return <Home lang="zh"/>;
}
