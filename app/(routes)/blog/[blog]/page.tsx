import { Calendar, User, Search, Linkedin, Instagram, Facebook, X } from "lucide-react";

const blogPosts = [
  {
    blog: "our-strength-your-business",
    image: "https://html.designingmedia.com/buyhost/assets/images/single-blog-tab-img1.jpg",
    title: "Our strength, Your Business",
    content:
      "This is the full content of the business blog post. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...",
    date: "October 30, 2022",
    author: "Admin",
  },
  {
    blog: "hows-the-economy",
    image: "https://html.designingmedia.com/buyhost/assets/images/single-blog-tab-img2.jpg",
    title: "How’s the Economy?",
    content:
      "This is the full content about the economy article. Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    date: "October 31, 2022",
    author: "Admin",
  },
  {
    blog: "strength",
    image: "https://html.designingmedia.com/buyhost/assets/images/single-blog-tab-img3.jpg",
    title: "Successful Business",
    content:
      "This is the full content about the economy article. Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    date: "October 31, 2022",
    author: "Admin",
  },
  {
    blog: "economy",
    image: "https://html.designingmedia.com/buyhost/assets/images/single-blog-tab-img4.jpg",
    title: "Our Economy",
    content:
      "This is the full content about the economy article. Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    date: "October 31, 2022",
    author: "Admin",
  }
];

const categories = [
  "Digital business",
  "Business Consulting",
  "Consulting",
  "Business & Finance",
];

const BlogSlugPage = async ({ params }: { params: Promise<{ blog: string }> }) => {
  const blogs = (await params).blog;
  const post = blogPosts.find((p) => p.blog === params.blog);

  if (!blogs) {
    return (
      <div className="text-center py-20 text-red-600">Post not found.</div>
    );
  }

  return (
    <>
      <section className="bg-gradient-to-r from-[#0B1C4D] to-[#0A2E83] py-24 relative">
        <div className="container mx-auto px-4">
          <h1 className="text-white text-5xl font-bold mb-4">{post.title}</h1>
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
      <section className="max-w-full mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <div className="bg-white shadow rounded overflow-hidden">
            <img
              src={post.image}
              alt={post.title}
              width={1200}
              height={600}
              className="w-full h-auto object-cover"
            />
            <div className="p-6">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0E1F51] mb-2">
                {post.title}
              </h1>

              <div className="flex items-center gap-4 text-sm text-blue-600 mb-4">
                <span className="flex items-center gap-1">
                  <User size={16} />
                  By : {post.author}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={16} />
                  {post.date}
                </span>
              </div>

              <p className="text-gray-700 text-base leading-relaxed whitespace-pre-line">
                {post.content}
              </p>
            </div>
          </div>
        </div>

        <aside className="space-y-10">

          <div className="border p-6 rounded shadow">
            <h2 className="text-lg font-semibold text-[#0E1F51] mb-4 border-b pb-2">
              Search News
            </h2>
            <div className="flex items-center border rounded overflow-hidden">
              <input
                type="text"
                placeholder="Search Here..."
                className="flex-grow px-3 py-2 outline-none"
              />
              <button className="bg-blue-600 p-2 text-white">
                <Search size={20} />
              </button>
            </div>
          </div>


          <div className="border p-6 rounded shadow">
            <h2 className="text-lg font-semibold text-[#0E1F51] mb-4 border-b pb-2">
              Popular Category
            </h2>
            <ul className="space-y-2 text-[#0E1F51] font-medium text-sm">
              {categories.map((cat, i) => (
                <li key={i} className="hover:text-blue-600 cursor-pointer">
                  {cat}
                </li>
              ))}
            </ul>
          </div>


          <div className="border p-6 rounded shadow">
            <h2 className="text-lg font-semibold text-[#0E1F51] mb-4 border-b pb-2">
              Follow Us
            </h2>
            <div className="flex gap-3">
              <a className="bg-blue-600 p-2 rounded-full text-white">
                <Linkedin size={18} />
              </a>
              <a className="bg-blue-600 p-2 rounded-full text-white">
                <Instagram size={18} />
              </a>
              <a className="bg-blue-600 p-2 rounded-full text-white">
                <Facebook size={18} />
              </a>
              <a className="bg-blue-600 p-2 rounded-full text-white">
                <X size={18} />
              </a>
            </div>
          </div>
        </aside>
      </section>
    </>
  );
};

export default BlogSlugPage;
