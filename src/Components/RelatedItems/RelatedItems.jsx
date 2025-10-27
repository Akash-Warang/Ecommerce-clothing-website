import React from 'react'
import data_product from '../assets/data'
import Items from '../Items/Items'
import './RelatedItems.css'


const RelatedItems = () => {
  return (
    <div className='relatedItems'>
        <h1>Related Items</h1>
        <hr />
        <div className="related-item-product">
            {data_product.map((items,i)=>{
                return<Items key={i} id={items.id} name={items.name} image={items.image}
            new_price={items.new_price} 
            old_price={items.old_price}/>
            })}
        </div>
    </div>
  )
}

export default RelatedItems