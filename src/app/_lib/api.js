import joi from "joi";
const postIdSchema = joi.number().integer().positive().max(100);

export const getPostById = async (postId) => {
  const { error, value: postIdNew } = postIdSchema.validate(Number(postId));
  if (error) {
    throw new Error("Invalid post ID: " + error.message);
  }
  const postDetailsRaw = await fetch(
    "https://jsonplaceholder.typicode.com/posts/" + postId
  );
  const postDetails = await postDetailsRaw.json();
  return {
    ...postDetails,
    success: true,
  };
};
