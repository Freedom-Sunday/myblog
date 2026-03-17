import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

const Notfound = () => {
    const history = useHistory();

    const handleClick = ()=>{
        history.push('/');
    }
    return ( 
        <div className="not-found">
            <h1>Error 404</h1>
            <p>Sorry, this page does not exist 👇🏼</p>

            <button onClick={handleClick}>Back to homepage</button>
        </div>
     );
}
 
export default Notfound;