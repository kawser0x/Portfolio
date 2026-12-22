import Contact from "@/component/Contact";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Contact",
  description:
    "Contact Kawser Ahamad about software development, projects and collaboration.",
};
export default function Page() {
  return <Contact standalone />;
}
