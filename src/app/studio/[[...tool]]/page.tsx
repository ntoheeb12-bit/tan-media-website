import Studio from "./Studio";
export const metadata = { title: "Content editor", robots: { index: false } };
export default function Page() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return <p style={{ padding: 40 }}>The content editor is not set up yet. Follow the Sanity steps in the README.</p>;
  return <Studio />;
}
