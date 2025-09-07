import { Metadata } from "next";
import React from "react";
import getAllUsers from "@/lib/getAllUsers";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Users",
};

export default async function UsersPage() {
  const usersData: Promise<User[]> = getAllUsers();
  const users = await usersData;

  return (
    <section className="min-h-screen bg-gray-100 text-gray-900 py-12 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Back button */}
        <h2 className="mb-6">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-800 font-medium underline"
          >
            ← Back to Home
          </Link>
        </h2>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-8 text-center">Users List</h1>

        {/* Users list */}
        <ul className="space-y-4">
          {users.map((user) => (
            <li
              key={user.id}
              className="p-4 bg-white rounded-lg shadow hover:shadow-md transition"
            >
              <Link
                href={`/users/${user.id}`}
                className="text-lg font-semibold text-purple-700 hover:underline"
              >
                {user.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
