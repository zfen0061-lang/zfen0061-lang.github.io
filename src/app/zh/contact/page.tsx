import { Contact } from '../../../views/profile';
import { pageInfo } from '../../../views/info';

export const metadata = pageInfo('zh', 'contact');
export default function Page() {
  return <Contact lang="zh"/>;
}
