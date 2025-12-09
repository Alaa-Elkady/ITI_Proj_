import "./Style.css"
import BlogPost from "./BlogPost";
function BlogPosts({ blogs }) {
  return (
    <div className="blogPosts">
      {blogs.map((blog,index) => {
        return <BlogPost blog={blog} key={index} />;
      })}
    </div>
  );
}
export default BlogPosts;
