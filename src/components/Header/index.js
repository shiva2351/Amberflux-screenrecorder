import Cookie from "js-cookie"
import { Link, withRouter } from "react-router-dom/cjs/react-router-dom.min"
import "./index.css"


const Header =(props)=>{
    const Logout=()=>{
        const {history}=props
        Cookie.remove("jwt_token")
        history.replace("/login")
    }
    console.log("header")
    return <nav className="header-card">
          <ul className="header-list">
            <Link to="/"><li>Home</li></Link>
            <Link to="/standup"><li>Form</li></Link>
            <Link to="/edit"><li>Edit</li></Link>
            <li><button onClick={Logout} type="button">Logout</button></li>
          </ul>
    </nav>
}


export default withRouter(Header)