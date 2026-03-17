import { useState } from "react";
import { useHistory } from "react-router-dom";

const Create = () => {

    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [author, setAuthor] = useState('');
    const [isPending, setIspending] = useState(false);
    const history = useHistory();

    const handleSubmit = (e)=>{
        e.preventDefault();
        const blog = { title, body, author };

        setIspending(true);
        setTimeout(() => {
            
        fetch('http://localhost:8000/blogs', {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify(blog)
        }).then(()=>{
            console.log('New blog added');
            setIspending(false);

            history.push('/');
        })
        }, 2000);
        
    }
    return ( 
        <div className="create">
            <h2>Add a new Blog...</h2>

            <form onSubmit={handleSubmit}>
                <label>Blog title:</label>
                <input type="text" required value={title} onChange={(e)=> setTitle(e.target.value)}/>

                <label>Blog body:</label>
                <textarea required value={body} onChange={(e)=> setBody(e.target.value)}></textarea>

                <label>Blog author: </label>
                <select value={author} onChange={(e)=> setAuthor(e.target.value)}>
                    <option defaultValue="nil">Select an author</option>
                    <option value="Axel">Axel</option>
                    <option value="Xana">Xana</option>
                    <option value="Joyce">Joyce</option>
                    <option value="Zinny">Zinny</option>
                    <option value="Betty">Betty</option>
                </select>

                {!isPending && <button>Add blog</button>}
                {isPending && <button>Adding new blog...</button>}
            </form>
        </div>
     );
}
 
export default Create;