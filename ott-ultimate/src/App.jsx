import {Routes,Route} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Platform from "./pages/Platform";
import Cart from "./pages/Cart";

export default function App(){
return(
<>
<Navbar/>
<Routes>
<Route path="/" element={<Home/>}/>
<Route path="/platform/:id" element={<Platform/>}/>
<Route path="/cart" element={<Cart/>}/>
</Routes>
</>
)
}
