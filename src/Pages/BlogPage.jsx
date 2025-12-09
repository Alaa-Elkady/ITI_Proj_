import { useState, useEffect } from "react";
import BlogForm from "../Components/BlogPageComponents/BlogForm";
import BlogPosts from "../Components/BlogPageComponents/BlogPosts";
function BlogPage() {
  const [blogs, setBlogs] = useState([]);

  const addBlog = (blog) => {
    setBlogs([...blogs, blog]);
  };
  useEffect(() => {
    localStorage.setItem("blogs", JSON.stringify(blogs));
  }, [blogs]);

  return (
    <div>
   
      <BlogForm addBlog={addBlog} />
      <BlogPosts blogs={blogs} />
    </div>
  );
}
export default BlogPage;
