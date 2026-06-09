import {Link} from "react-router-dom";
import {useSelector} from "react-redux";

export default function Navbar(){
const items=useSelector(state=>state.cart.items);
const count=items.reduce((a,b)=>a+b.quantity,0);

return(
<nav className="navbar">
<h2>OTT HUB</h2>
<div className="nav-links">
<Link to="/">Home</Link>
<Link to="/cart">Cart ({count})</Link>
</div>
</nav>
)
}
