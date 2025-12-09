import "./Style.css"
function BlogPost({ blog }) {
  return (
    <div className="blogPost">
      <img src={blog.url} className="blogPost__img" />
      <div className="blogPost__content">
        <div className="blogPost__title">{blog.title}</div>
        <div className="blogPost__desc">{blog.desc}</div>
      </div>
    </div>
  );
}
export default BlogPost;
