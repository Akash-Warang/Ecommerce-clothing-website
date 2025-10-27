import React, { useContext } from 'react'
import { ShopContext } from '../../Context/ShopContext'
import dropdown_icon from '../assets/dropdown_icon.png'
import Items from '../Items/Items'
import '../Pages/CSS/ShopCategory.css'

const ShopCategory = (props) => {

  let {all_product} =useContext(ShopContext)
  return (
    <div className='shop-category'>
      <img src={props.banner} alt="" />
      <div className="shop-category-indexSort">
      <p>
        <span>Showing 1-12</span>Out of 36 Products
      </p>
      <div className='shop-category-sort'>
        Sort by <img src={dropdown_icon} alt="" />
      </div>
      </div>
      <div className="shopCategory-products">
        {all_product.map((items,i)=>{
          if(props.category === items.category){
            return<Items key={i} id={items.id} name={items.name} image={items.image}
            new_price={items.new_price} 
            old_price={items.old_price}/>
          }else{
            return null;
          }
        })}
      </div>
        <div className="shopCategory-button">
          <button>Explore More</button>
        </div>
    </div>
   
  )
}

export default ShopCategory