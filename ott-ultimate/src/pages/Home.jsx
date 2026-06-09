import {Link} from "react-router-dom";
import {ottPlatforms} from "../data/data";

export default function Home(){
return(
<div>
<div className="hero">
<div className="overlay">
<h1>Unlimited Entertainment</h1>
<p>Watch movies, shows and subscriptions in one place.</p>
</div>
</div>

<h2 className="section-title">OTT Platforms</h2>

<div className="platform-grid">
{ottPlatforms.map(platform=>(
<Link key={platform.id} to={`/platform/${platform.id}`} className="platform-card">
<h2>{platform.name}</h2>
<p>Subscription ₹{platform.subscriptionPrice}</p>
</Link>
))}
</div>
</div>
)
}
