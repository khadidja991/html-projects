import React from 'react'
import { useState } from 'react'

export default function Testing() {
  const  [cart, setCart] = useState(0);
  return (
      
    <div className='border-1 m-auto'>
    <h1>your cart has: {cart}items</h1>
    <img src="breakfast1.png" alt="food" className="w-45 h-45" />
    <div className='flex justify-center items-center gap-4'>
    <span  onClick={() => setCart(cart + 1)} className="border-1 p-1 cursor-pointer">➕</span>
    <span  onClick={() => setCart(cart - 1)} className="border-1 p-1 cursor-pointer">➖</span>
    <button  onClick={()=> setCart(0)} className="border-1 p-1 cursor-pointer">clear</button>
    </div>
    </div>
  )
}
