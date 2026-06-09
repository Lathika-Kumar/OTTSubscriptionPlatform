import {useDispatch,useSelector} from "react-redux";
import {addItem,removeItem,clearCart} from "../features/cart/cartSlice";

export default function Cart(){

const dispatch=useDispatch();
const items=useSelector(state=>state.cart.items);

const total=items.reduce((a,b)=>a+(b.price*b.quantity),0);

return(
<div className="cart-page">
<h1>Your Cart</h1>

{items.length===0 ? (
<h2>Cart is Empty</h2>
):(
<>
<div className="cart-grid">
{items.map(item=>(
<div className="cart-card" key={item.id}>
<img src={item.image} alt={item.title}/>
<div className="cart-content">
<h3>{item.title}</h3>
<p>₹{item.price}</p>

<div className="controls">
<button onClick={()=>dispatch(removeItem(item.id))}>-</button>
<span>{item.quantity}</span>
<button onClick={()=>dispatch(addItem(item))}>+</button>
</div>
</div>
</div>
))}
</div>

<div className="summary">
<h2>Total: ₹{total}</h2>
<button className="checkout">Proceed To Buy</button>
<button className="clear-btn" onClick={()=>dispatch(clearCart())}>Clear Cart</button>
</div>
</>
)}
</div>
)
}
