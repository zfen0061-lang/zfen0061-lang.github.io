import { Catalogue } from '../../../views/projects';
import { pageInfo } from '../../../views/info';

export const metadata = pageInfo('en', 'projects');
export default function Page() {
  return <Catalogue lang="en"/>;
}
