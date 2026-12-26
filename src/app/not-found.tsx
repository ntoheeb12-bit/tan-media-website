import Link from "next/link";
export default function NotFound() {
  return (<div className="wrap nf"><h1>This page does not exist.</h1><p>The link may be old or mistyped.</p><Link className="btn" href="/">Go to the home page</Link></div>);
}
