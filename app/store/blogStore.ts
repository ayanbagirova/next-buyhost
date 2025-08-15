// import { create } from 'zustand';

// type BlogPost = {
//   blog: string;
//   image: string;
//   title: string;
//   content: string;
//   date: string;
//   author: string;
// };

// type BlogStore = {
//   blogs: BlogPost[];
//   addBlog: (blog: BlogPost) => void;
//   removeBlog: (slug: string) => void;
// };

// export const useBlogStore = create<BlogStore>((set) => ({
//   blogs: [],
//   addBlog: (blog) =>
//     set((state) => ({
//       blogs: [...state.blogs, blog],
//     })),
//   removeBlog: (slug) =>
//     set((state) => ({
//       blogs: state.blogs.filter((b) => b.blog !== slug),
//     })),
// }));