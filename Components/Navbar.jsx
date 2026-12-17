
import {Link}  from "react-router-dom";



const Navbar = ()=> {


return(


<nav style={{padding:"10px",backgroundColor:"yellow"}}>
    <Link to = "/"> Home</Link>
    <Link to = "/service"> Service</Link>
    <Link to = "/contact"> Contact</Link>
</nav>




);




}


export default Navbar;