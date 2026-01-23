import { Link } from "react-router-dom"
import "../components/styles.css"

function Navbar() {
    return (
        <div className="head">
            <Link to="/" >Main</Link>
            <Link to="/temperature" >Weather Page</Link>
            <Link to="/Population"> Population</Link>
            <Link to="/education"> Education</Link>
            <Link to="/foodrecipe"> Foodrecipe</Link>
            <Link to="/water-resources"> Water Resources</Link>
        </div>
    )
}

export default Navbar
