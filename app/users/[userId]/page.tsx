import getUser from "@/lib/getUser";
import getUserPosts from "@/lib/getUserPosts";
import UserPosts from "./components/UserPosts";
import { Metadata } from "next";
import getAllUsers from "@/lib/getAllUsers";
import { notFound } from "next/navigation";

interface pageParams {
  params: Promise<{ userId: string }>;
}

export async function generateMetadata({
  params,
}: pageParams): Promise<Metadata> {
  const awaitedParams = await params;
  const userId = Number(awaitedParams.userId);
  const user = await getUser(userId);

  if (!user) {
    return {
      title: "User Not Found",
    };
  }

  return {
    title: user.name,
    description: `This is the page of ${user.name}`,
  };
}

export default async function UserPage({ params }: pageParams) {
  const awaitedParams = await params;
  const userId = Number(awaitedParams.userId);
  const userData = getUser(userId);
  const userPostsData = getUserPosts(userId);

  const user = await userData;

  if (!user) return notFound();

  return (
    <section className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-purple-50 py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-10">
        {/* User Info */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-extrabold text-purple-700 tracking-tight">
            {user.name}
          </h2>
          <p className="text-gray-500 mt-3 text-lg italic">
            User ID:{" "}
            <span className="font-semibold text-gray-700">{user.id}</span>
          </p>
        </div>

        {/* Divider */}
        <div className="h-[2px] w-full bg-gradient-to-r from-purple-400 to-pink-400 mb-10"></div>

        {/* Posts */}
        <h3 className="text-2xl font-semibold mb-6 text-gray-800 border-l-4 border-purple-500 pl-3">
          Posts by {user.name}
        </h3>
        <div className="space-y-6">
          <UserPosts promise={userPostsData} />
        </div>
      </div>
    </section>
  );
}

export async function generateStaticParams() {
  const userData: Promise<User[]> = getAllUsers();
  const users = await userData;

  return users.map((user) => ({
    userId: user.id.toString(),
  }));
}
