// 'use client';
// import { useState } from 'react';
// import Swal from 'sweetalert2';
// import { useBlogStore } from '../../store/blogStore';
// import SingleCardForBlog from '../../components/SingleCardForBlog';

// export default function Dashboard() {
//   const { blogs, addBlog, removeBlog } = useBlogStore();

//   const [formData, setFormData] = useState({
//     blog: '',
//     title: '',
//     image: '',
//     content: '',
//     date: '',
//     author: '',
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleAddBlog = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!formData.title || !formData.content || !formData.image) return;

//     addBlog(formData);
//     setFormData({ blog: '', title: '', image: '', content: '', date: '', author: '' });
//   };

//   const handleRemoveBlog = (slug: string) => {
//     Swal.fire({
//       title: 'Are you sure?',
//       text: 'Do you really want to delete this blog?',
//       icon: 'warning',
//       showCancelButton: true,
//       confirmButtonText: 'Yes, delete it!',
//       cancelButtonText: 'No, keep it',
//       reverseButtons: true,
//     }).then((result) => {
//       if (result.isConfirmed) {
//         removeBlog(slug);
//         Swal.fire('Deleted!', 'The blog has been removed.', 'success');
//       } else if (result.dismiss === Swal.DismissReason.cancel) {
//         Swal.fire('Cancelled', 'Your blog is safe ', 'info');
//       }
//     });
//   };

//   return (
//     <div className="max-w-4xl mx-auto p-6">
//       <h1 className="text-3xl font-bold mb-6 text-[#0E1F51]">Blog Dashboard</h1>

//       <form
//         onSubmit={handleAddBlog}
//         className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12 bg-gray-100 p-6 rounded shadow"
//       >
//         <input
//           type="text"
//           name="blog"
//           placeholder="Slug"
//           value={formData.blog}
//           onChange={handleChange}
//           className="border p-2 rounded"
//           required
//         />
//         <input
//           type="text"
//           name="title"
//           placeholder="Title"
//           value={formData.title}
//           onChange={handleChange}
//           className="border p-2 rounded"
//           required
//         />
//         <input
//           type="text"
//           name="image"
//           placeholder="Image"
//           value={formData.image}
//           onChange={handleChange}
//           className="border p-2 rounded"
//           required
//         />
//         <input
//           type="text"
//           name="date"
//           placeholder="Date"
//           value={formData.date}
//           onChange={handleChange}
//           className="border p-2 rounded"
//           required
//         />
//         <input
//           type="text"
//           name="author"
//           placeholder="Author"
//           value={formData.author}
//           onChange={handleChange}
//           className="border p-2 rounded"
//         />
//         <textarea
//           name="content"
//           placeholder="Content"
//           value={formData.content}
//           onChange={handleChange}
//           className="border p-2 rounded col-span-full"
//           rows={4}
//           required
//         />
//         <button
//           type="submit"
//           className="col-span-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
//         >
//           Add Blog
//         </button>
//       </form>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {blogs.length === 0 ? (
//           <p className="col-span-full text-gray-500 text-center">No blogs yet.</p>
//         ) : (
//           blogs.map((post) => (
//             <div key={post.blog} className="relative">
//               <SingleCardForBlog post={post} />
//               <button
//                 onClick={() => handleRemoveBlog(post.blog)}
//                 className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded hover:bg-red-700"
//               >
//                 Remove
//               </button>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// }