import { blogs } from "@/contents/blogs";
import Link from "next/link";
import { FaCalendarAlt, FaClock } from "react-icons/fa";

const Blogs = () => {
  return (
    <section className='py-20'>
      <h2 className='text-3xl font-bold text-center mb-12'>Latest Blog Post</h2>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        {blogs.map((blog) => (
          <article key={blog.slug} className='bg-slate-100 dark:bg-gray-900 p-5 rounded-lg shadow-md'>
            <Link href={`blogs/${blog.slug}`} target='_blank' rel='noopener noreferrer'>
              <h3 className='text-xl font-semibold mb-2 hover:text-primary transition-colors duration-300'>{blog.title}</h3>
            </Link>

            <p className='text-gray-600 dark:text-gray-300 mb-4'>{blog.excerpt}</p>
            <div className='flex items-center text-gray-500 dark:text-gray-400 space-x-4 text-xs'>
              <span className='flex items-center'>
                <FaCalendarAlt className='mr-2' />
                {new Date(blog.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                })}
              </span>
              <span className='flex items-center'>
                <FaClock className='mr-2' />
                {blog.readTime}
              </span>
            </div>
          </article>
        ))}
      </div>
      <div className='text-center mt-12'>
        <Link href='/blogs' className='bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-full text-lg font-semibold  transition-colors duration-200'>
          View All Posts
        </Link>
      </div>
    </section>
  );
};

export default Blogs;
