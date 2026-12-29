import Link from 'next/link';
import './styles.css';

export default function Missing() {
  return <html lang="en"><head><title>Page not found · Polo</title></head><body>
    <main className="shell page-intro">
      <p className="mono">404 / Polo</p>
      <h1>Page not found.</h1>
      <p>Try the project index or return to the homepage.</p>
      <div className="actions"><Link href="/" className="btn filled">Home</Link><Link href="/projects/" className="btn">All projects</Link><Link href="/zh/" lang="zh-CN" className="btn">中文首页</Link></div>
    </main>
  </body></html>;
}
