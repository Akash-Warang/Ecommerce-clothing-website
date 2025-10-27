import React from 'react'
import '../Items/Items.css'
import { Link } from 'react-router-dom'

const Items = ({id ,name,image,new_price,old_price}) => {
    
  return (
    <div className='item'>
        <Link to={ `/product/${id} `} ><img src={image} alt="" onClick={()=>{window.scrollTo(0,0)}} /></Link>
        <p>{name}</p>
        <div className='item-prices'>
            <div className="new-prices">${new_price}</div>
            <div className="old-prices"><p>${old_price}</p></div>
        </div>

    </div>
  )
}

export default Items