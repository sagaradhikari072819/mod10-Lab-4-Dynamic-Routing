import { Link } from "react-router-dom";

interface BlogPageProps {
  blogs: [];
}

function BlogPage({ blogs }: BlogPageProps) {
  console.log(blogs);

  return (
    <main>
      <h1 className="text-4xl md:text-5xl font-extrabold text-blue-600 text-center mt-10 drop-shadow-lg tracking-wide m-5">
        Blog Page
      </h1>
      <ul>
        {blogs &&
          blogs.map((blog) => (
            <li key={blog.id}>
              <Link to={`/blog/${blog.slug}`}>{blog.title}</Link>
              <p>{blog.content.substring(0, 100)}...</p>
            </li>
          ))}
      </ul>
    </main>
  );
}

export default BlogPage;
