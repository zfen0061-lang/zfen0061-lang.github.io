import { Home } from '../../views/home';
import { pageInfo } from '../../views/info';

export const metadata = pageInfo('en', 'home');
export default function Page() {
  return <Home lang="en"/>;
}
