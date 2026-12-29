import { Catalogue } from '../../../views/projects';
import { pageInfo } from '../../../views/info';

export const metadata = pageInfo('zh', 'projects');
export default function Page() {
  return <Catalogue lang="zh"/>;
}
