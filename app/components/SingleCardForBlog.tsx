'use client';
import Link from "next/link";
import { Calendar, User } from "lucide-react";

type BlogPost = {
  blog: string;
  image: string;
  title: string;
  content: string;
  date: string;
  author: string;
};

export default function SingleCardForBlog({ post }: { post: BlogPost }) {
  return (
    <div className="bg-white shadow-md rounded-md overflow-hidden">
      <img
        src={post.image}
        alt={post.title}
        width={600}
        height={350}
        className="w-full object-cover"
      />

      <div className="p-6">
        <div className="flex items-center gap-4 text-sm text-blue-600 mb-2">
          <span className="flex items-center gap-1">
            <User size={16} />
            Posted by {post.author}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={16} />
            {post.date}
          </span>
        </div>

        <Link
          href={`/blog/${post.blog}`}
          className="block text-lg font-semibold text-[#0E1F51] hover:text-blue-600 transition mb-2"
        >
          {post.title}
        </Link>

        <p className="text-gray-600 text-sm mb-4">{post.content}</p>

        <Link
          href={`/blog/${post.blog}`}
          className="text-sm font-semibold text-[#0E1F51] hover:text-blue-600 underline underline-offset-4"
        >
          Read More
        </Link>
      </div>
    </div>
  );
}