import Hello from "@/components/Hello";
import Link from "next/link";

const page = () => {
  return (
    <div>
      <p>Hello about page</p>
      <Hello />
      <p>Click the link below to view the list of posts:</p>
      <Link href="/posts"></Link>
    </div>
  );
};

export default page;
