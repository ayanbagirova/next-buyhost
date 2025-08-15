'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import SingleCardForBlog from '../../components/SingleCardForBlog';

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search')?.toLowerCase() || '';

  useEffect(() => {
    const fetchBlogs = async () => {
      const res = await fetch('/api/blogs');
      const data = await res.json();
      setBlogs(data);
    };
    fetchBlogs();
  }, []);

  const filteredBlogs = blogs.filter((blog: any) =>
    blog.title.toLowerCase().includes(searchQuery)
  );

  return (
    <>
      <section className="bg-gradient-to-r from-[#0B1C4D] to-[#0A2E83] py-24 relative">
        <div className="container mx-auto px-4">
          <h1 className="text-white text-5xl font-bold mb-4">Blog</h1>
          <p className="text-white text-lg max-w-2xl">
            Lorem ipsum dolor sit amet, consectetuer adipiscing aenean commodo ligula ege.
          </p>
          <div className="mt-7">
            <button className="border border-white text-white px-4 py-2 rounded">
              Home <span className="text-blue-400">~ Blog</span>
            </button>
          </div>
        </div>
        <div className="absolute inset-0">
          <div className="w-full h-full bg-[url('/hex-bg.svg')] bg-no-repeat bg-right opacity-10"></div>
        </div>
      </section>

      <section className="bg-white py-12 px-4 lg:px-0 max-w-screen-xl mx-auto">
        {filteredBlogs.length === 0 ? (
          <p className="text-center text-gray-600">No blogs found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBlogs.map((post: any) => (
              <SingleCardForBlog key={post.blog} post={post} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}