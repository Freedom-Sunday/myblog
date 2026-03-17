import { Link } from "react-router-dom/cjs/react-router-dom.min";

const BlogList = ({blogs, title}) => {
    
  return (
    <div className="blog-list">
        <h3>{ title }</h3>
      {blogs.map((blog) => (
        <div className="blog-preview" key={blog.id}>
          
              <h3>{ blog.title }</h3>
              <p>Written by { blog.author }</p>
              <Link to={`/blogs/${blog.id}`}>Details...</Link>
           
        </div>
      ))}
    </div>
  );
};

export default BlogList;
