import "./Style.css"
import { useEffect, useState } from "react";
function BlogForm({addBlog}) {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const blog = { url, title, desc };
    addBlog(blog)
    setUrl("");
    setTitle("");
    setDesc("");
  };
useEffect(()=>{

})
  return (
   <div className="blogForm__section">
    <h1>Add your blog post </h1>
     <form className="blogForm" onSubmit={handleSubmit}>
      <input
        type="text"
        className="blogForm__img"
        placeholder="Blog Image URL"
        value={url}
        onChange={(e) => setUrl( e.target.value)}
      />
      <input
        type="text"
        className="blogForm__title"
        placeholder="Blog Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="blogForm__desc"
        placeholder="Blog Description"
        value={desc}
        onChange={(e) => setDesc( e.target.value)}
      ></textarea>
      <button type="submit" className="blogForm__submit" >
        Submit
      </button>
    </form>
   </div>
  );
}
export default BlogForm;
