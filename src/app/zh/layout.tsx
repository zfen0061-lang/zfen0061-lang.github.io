import { Shell, sharedMetadata } from '../shell';

export const metadata = sharedMetadata;
export default function Layout({children}: {children: React.ReactNode}) {
  return <Shell lang="zh">{children}</Shell>;
}
