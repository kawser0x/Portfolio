import About from "@/component/About";
import Practice from "@/component/Practice";
export const metadata = {
  title: "About",
  description:
    "Kawser Ahamad’s education, independent projects, GitHub activity and Codeforces statistics.",
};
export default function Page() {
  return (
    <>
      <About standalone />
      <Practice />
    </>
  );
}
