import { getPostById } from "@/app/_lib/api";
import Section from "@/components/container/Section";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const posts = await fetch("https://jsonplaceholder.typicode.com/posts").then(
    (res) => res.json()
  );

  return posts.map((post) => ({
    postId: post.id.toString(),
  }));
}

export async function generateMetadata({ params }) {
  try {
    const { postId } = await params;
    const fetchedPost = await getPostById(postId);
    const truncateString = (str, maxLength = 160) =>
      str.length > maxLength ? str.slice(0, maxLength).trim() + "…" : str;
    return {
      title: fetchedPost.title,
      description: truncateString(fetchedPost.body),
    };
  } catch (e) {
    console.log("Error in fetching post: " + e.message);
    return {
      title: "Post Not Found",
      description: "The requested post could not be found.",
    };
  }
}

const page = async ({ params }) => {
  const { postId } = await params;
  try {
    const aPost = await getPostById(postId);
    return (
      <Section>
        <h1 className="text-3xl font-bold mb-4">
          {aPost["title"]} [#{postId}]
        </h1>
        <p className="text-xl">{aPost["body"]}</p>
      </Section>
    );
  } catch (error) {
    // console.error("Error: " + error.message);
    notFound();
    // return {
    //   success: false,
    //   message: error.message,
    // };
  }
};

export default page;
