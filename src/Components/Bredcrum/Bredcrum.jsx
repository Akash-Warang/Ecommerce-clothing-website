import React from 'react'
import './Bredcrum.css'
import arrow_icon from '../assets/breadcrum_arrow.png'

const Bredcrum = ({product}) => {
  return (
    <div className='bredcrum'>
        <span>Home</span><img src={arrow_icon} alt="" />
        <span>Shop</span><img src={arrow_icon} alt="" />
        <span> {product.category} </span> <img src={arrow_icon} alt="" />
        <span>{product.name}</span>

    </div>
  )
}

export default Bredcrum