export default async function getUserPosts(
  userId: number
): Promise<Post[] | null> {
  try {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) throw new Error("failed to fetch user posts");
    return res.json();
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
}
