interface UserPostsProps {
  promise: Promise<Post[] | null>;
}

export default async function UserPosts({ promise }: UserPostsProps) {
  const posts = await promise;

  if (!posts || posts.length === 0)
    return (
      <p className="text-center text-gray-500 text-lg mt-6">
        No posts found.
      </p>
    );

  return (
    <div className="space-y-6 mt-8">
      {posts.map((post) => (
        <article
          key={post.id}
          className="p-6 bg-white rounded-xl shadow hover:shadow-md transition"
        >
          <h2 className="text-xl font-semibold text-purple-700 mb-2">
            {post.title}
          </h2>
          <p className="text-gray-700 leading-relaxed">{post.body}</p>
        </article>
      ))}
    </div>
  );
}
