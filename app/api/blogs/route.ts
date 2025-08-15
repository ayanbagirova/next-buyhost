import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
 const blogPosts = [
  {
    blog: "our-strength-your-business",
    image: "https://html.designingmedia.com/buyhost/assets/images/single-blog-tab-img1.jpg",
    title: "Our strength, Your Business",
    content: "This is the full content of the business blog post.",
    date: "October 30, 2022",
    author: "Admin",
  },
  {
    blog: "hows-the-economy",
    image: "https://html.designingmedia.com/buyhost/assets/images/single-blog-tab-img2.jpg",
    title: "How’s the Economy?",
    content: "This is the full content about the economy article.",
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
  return new Response(JSON.stringify(blogPosts), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}