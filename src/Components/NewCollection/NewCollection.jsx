import React from 'react'
import new_collection from '../assets/new_collections'
import '../NewCollection/NewCollection.css'
import Items from '../Items/Items'

const NewCollection = () => {
  return (
    <div className='new-collection'>
        <h1>New Collection</h1>
        <hr />
        <div className='collection'>
            {new_collection.map((items,i)=>{
                return <Items key={i} id={items.id} name={items.name} image={items.image}
                new_price={items.new_price} old_price={items.old_price} />
            })}
        </div>

    </div>
  )
}

export default NewCollection