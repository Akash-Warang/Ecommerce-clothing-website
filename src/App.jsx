

import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Shop from './Components/Pages/Shop'
import Product from './Components/Pages/Product'
import ShopCategory from './Components/Pages/ShopCategory'
import { LoginSignUp } from './Components/Pages/LoginSignUp'
import Cart from './Components/Pages/Cart'
import Footer from './Components/Footer/Footer'
import banner_mens from './Components/assets/banner_mens.png'
import banner_womens from './Components/assets/banner_women.png'
import banner_kids from './Components/assets/banner_kids.png'

function App() {
  

  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
        <Route path='/' element={<Shop/>}/>
        <Route path='/product' element={<Product/>}>
          <Route  path=':productId' element={<Product/>}></Route>
        </Route>

        <Route path='/mens' element={<ShopCategory category={"men"} banner={banner_mens}/>} ></Route>
        <Route path='/womens' element={<ShopCategory category={"women"} banner={banner_womens} />}> </Route>
        <Route path='/kids' element={<ShopCategory category={"kid"} banner={banner_kids}/>}> </Route>

        <Route path='/login'element={<LoginSignUp/>}></Route>
        <Route path='/cart' element={<Cart/>}></Route>

    </Routes>
    <Footer/>
    </BrowserRouter>
    
  )
}

export default App
