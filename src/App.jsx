import { Navigate, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Prodcuts from "./pages/Prodcuts"
import Cart from "./pages/Cart"
import ErrorPage from "./pages/ErrorPage"
import Layout from "./layout/Layout"

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/products" element={<Prodcuts/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="*" element={<Navigate to={"/notfound"}/>}/>
        <Route path="/notfound" element={<ErrorPage/>}/>
      </Routes>
    </Layout>
  )
}

export default App