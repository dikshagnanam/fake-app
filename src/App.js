import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Posts from "./pages/Posts";
import "./App.css";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/posts" element={<Posts />} />
      <Route
  path="/login"
  element={<Login />}
/>
<Route
  path="/cart"
  element={<Cart />}
/>
</Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
