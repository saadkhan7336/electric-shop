import React,{useEffect} from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../redux/cartSlice';
import { setProducts } from '../../redux/productSlice';




function Menswear() {
    const dispatch =useDispatch();
    const products =useSelector((state)=>state.products.items);
  
    useEffect(()=>{
        //simple fetch --no axios 
        fetch("https://fakestoreapi.com/products")
        .then(res =>res.json())
        .then(data=>dispatch(setProducts(data)));
    },[dispatch]);
  
    return (
        <div className='container py-10'>
            <h1 className='text-2xl font-bold mb-6 '>Men's Wear</h1>
            <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4  gap-5'>
                {products.map(product=>(
                    <div key={product.id} className='border p-4 rounded shadow'>
                        <img src={product.image} className='object-contain h-40 mx-auto '   />
                        <h3 className='font-semibold text-sm mt-2'>
                            {product.title}
                        </h3>
                        <p className='text-gray-600'>Rs{product.price}</p>
                        <button className="mt-2 bg-primary text-white px-3 py-1 rounded hover:bg-secondary"
                         onClick={()=>dispatch(addToCart(product))  }>Add to Cart</button>
                    </div>
                ))}
            </div>
        </div>
  )
}

export default Menswear
