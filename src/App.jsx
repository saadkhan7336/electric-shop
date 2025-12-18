import Navbar from './components/Navbar/Navbar'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Hero from './components/Hero/Hero'
import Products from './components/Products/Products'
import TopProducts from './components/TopPrroducts/TopProducts'
import Banner from './components/Banner/Banner'
import Subscribe from './components/Subscribe/Subscribe'
import Testimonials from './components/Testimonials/Testimonials'
import Footer from './components/Footer/Footer'
import Menswear from './components/Menswear/Menswear';
import Cart from './components/Cart/Cart';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import Login from './components/Login/Login';

function App() {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path='/'
        element={
          <>
          <Hero/>
<Products/>
<TopProducts/>
<Banner/>
<Subscribe/>
<Testimonials/>
          </>
        }
        />
        <Route path='mens-wear' element={<Menswear/>} />
        <Route path='cart' element={
          <ProtectedRoute>
          <Cart/>
          </ProtectedRoute>
          }   />
          <Route path='/login' element={<Login/>}   />
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App
