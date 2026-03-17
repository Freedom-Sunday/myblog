import { useHistory, useParams } from "react-router-dom/cjs/react-router-dom.min";
import useFetch from "./useFetch";

const Blogdetails = () => {
    const { id } = useParams();
    const { data: blog, isPending, error } = useFetch(`http://localhost:8000/blogs/${id}`);
    const history = useHistory();

    const handleDelete = ()=>{
        fetch(`http://localhost:8000/blogs/${id}`, {
            method: "DELETE"
        }).then(()=>{
            history.push('/');
        })
    }


    return ( 
        <div className="blogdetails">
            { error && <div>{error}</div> }
            { isPending && <div>Loading...</div> }
            { blog && <article>
                <h3>{ blog.title }</h3>
                <p>Written by: <strong>{ blog.author }</strong></p>
                <p>{ blog.body }</p>

                <button onClick={handleDelete}>Delete blog</button>
            </article> }
        </div>
     );
}
 
export default Blogdetails;