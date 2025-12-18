import React from 'react'
import logo from '../../assets/logo.png'
import { IoMdSearch } from 'react-icons/io'
import { FaCaretDown, FaCartShopping } from "react-icons/fa6";
import Darkmode from './Darkmode';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useDispatch  } from 'react-redux';
import {logout} from '../../redux/authSlice'


const Menu =[
  {
    id:1,
    name:"Home",
    link:'/#'
  },
  {
    id:2,
    name:'Top Rated',
    link:'/#services'
  },
  {
    id:3,
    name:'Mens wear',
    link:'/#'
  },
  {
    id:4,
    name:'Electronics',
    link:"/#"
  },
];
const DropdownLinks =[
  {
    id:1,
    name:'Trending Products',
    link:'/#',
  },
  {
    id:2,
    name:'Best Selling',
    link:'/#',
  },
  {
    id:3,
    name:'Top Rated '
  },
];

function Navbar() {
const totalQuantity =useSelector((state)=>state.cart.totalQuantity);
const dispatch=useDispatch();
const {isAuthenticated} =useSelector((state)=>state.auth);


  return (
    <div className='shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 relative z-40'>
      {/* upper navbar */}
      <div className='bg-primary/40 py-2'>
      <div className='continer flex justify-between items-center'>
        <div>
          <a href='#' className='font-bold text-2xl sm:text-3xl flex gap-2'>
            <img src={logo} className='w-10'/>
            E-Shop
          </a>
        </div>
        {/* searchbar */}
        <div className='flex justify-between items-center gap-4'>
          <div className='relative group hidden sm:block'>
            <input type='text' placeholder='search'
            className='w-[200px] sm-[200px] group-hover:w-[300px] transition-all duration-300 rounded-full border border-gray-300 px-2 py-1 focus:border-primary focus:outline-none focus:border-1 dark:border-gray-500 dark:bg-gray-800'           />
            <IoMdSearch className='text-gray-500 group-hover:text-primary absolute top-1/2 -translate-y-1/2 right-3 '/>
          </div>
          {/* order button */}
          <Link
  to="/cart"
  className="relative bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group"
>
  <span className="group-hover:block hidden transition-all duration-200">
    Cart
  </span>
  <FaCartShopping className="text-xl text-white drop-shadow-sm cursor-pointer" />

  {totalQuantity > 0 && (
    <span className="absolute -top-2 -right-2 bg-red-600 text-xs w-5 h-5 flex items-center justify-center rounded-full">
      {totalQuantity}
    </span>
  )}
</Link>
          {/* Darkmode Switch */}
          <div>
            <Darkmode/>
          </div>
        </div>
      </div>
      </div>

      {/* Auth Buttons */}
<div>
  {isAuthenticated ? (
    <button
      onClick={() => dispatch(logout())}
      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
    >
      Logout
    </button>
  ) : (
    <Link
      to="/login"
      className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
    >
      Login
    </Link>
  )}
</div>

      {/* lower navbar */}
      <div className='flex justify-center '>
        <ul className='sm:flex hidden  items-center gap-4'>
          {Menu.map((data)=>(
            <li key={data.id}>
              {data.name ==='Mens wear' ? (
                <Link 
                 to="/mens-wear" 
                 className='inline-block px-4 hover:text-primary duration-200'  >
                {data.name}
                </Link>
              ) :( 
              <a href={data.link}
              className='inline-block px-4 hover:text-primary duration-200'   >
                {data.name}
              </a>
)}
            </li>
          ))}
          {/* Simple Dropdown and Links */}
          <li className='group  relative cursor-pointer'>
            <a href='#' className='flex items-center gap-[2px] py-2'>
              Trending Products
              <span>
                <FaCaretDown className='transition-all duration-200 group-hover:rotate-180'/>
              </span>
            </a>
            <div className='absolute hidden dark:bg-gray-900 dark:text-white z-[9999]  group-hover:block w-[200px] rounded-md bg-white p-2 text-black shadow-md  '>
              <ul>
                {DropdownLinks.map((data)=>(
                  <li key={data.id}>
                    <a href={data.link} className='inline-block w-full rounded-md p-1.5 hover:bg-primary/20'  >
                      {data.name}
                    </a>
                  </li>
                ))
                  
                }
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Navbar
