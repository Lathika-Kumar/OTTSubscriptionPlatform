import {useParams} from "react-router-dom";
import {useDispatch,useSelector} from "react-redux";
import {ottPlatforms} from "../data/data";
import {addItem,removeItem} from "../features/cart/cartSlice";

export default function Platform(){

const {id}=useParams();
const dispatch=useDispatch();
const cartItems=useSelector(state=>state.cart.items);

const platform=ottPlatforms.find(p=>p.id===Number(id));

const subItem=cartItems.find(
item=>item.id===`sub-${platform.id}`
);

return(
<div>

<div className="banner" style={{backgroundImage:`url(${platform.banner})`}}>
<div className="banner-overlay">
<h1>{platform.name}</h1>
<p>Premium OTT Subscription</p>
</div>
</div>

<div className="subscription-box">
<h2>{platform.name} Subscription</h2>
<p>₹{platform.subscriptionPrice}/month</p>

{subItem ? (
<div className="controls">
<button onClick={()=>dispatch(removeItem(`sub-${platform.id}`))}>-</button>
<span>{subItem.quantity}</span>
<button onClick={()=>dispatch(addItem({
id:`sub-${platform.id}`,
title:`${platform.name} Subscription`,
price:platform.subscriptionPrice,
image:platform.banner
}))}>+</button>
</div>
):(
<button className="add-btn" onClick={()=>dispatch(addItem({
id:`sub-${platform.id}`,
title:`${platform.name} Subscription`,
price:platform.subscriptionPrice,
image:platform.banner
}))}>
Buy Subscription
</button>
)}

</div>

<h2 className="section-title">Movies & Series</h2>

<div className="movie-grid">
{platform.movies.map(movie=>{

const cartItem=cartItems.find(item=>item.id===movie.id);

return(
<div className="movie-card" key={movie.id}>
<img src={movie.image} alt={movie.title}/>
<div className="movie-content">
<h3>{movie.title}</h3>
<p>₹{movie.price}</p>

{cartItem ? (
<div className="controls">
<button onClick={()=>dispatch(removeItem(movie.id))}>-</button>
<span>{cartItem.quantity}</span>
<button onClick={()=>dispatch(addItem(movie))}>+</button>
</div>
):(
<button className="add-btn" onClick={()=>dispatch(addItem(movie))}>
+ Add
</button>
)}

</div>
</div>
)
})}
</div>

</div>
)
}
