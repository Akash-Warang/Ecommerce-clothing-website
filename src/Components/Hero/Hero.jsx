import React from 'react'
import hero_icon from '../assets/hand_icon.png'
import arrow_icon from '../assets/arrow.png'
import hero_image from '../assets/hero_image.png'
import '../Hero/Hero.css'
function Hero() {
  return (
    <div className='hero'>
        <div className='hero-left-side'>
            <h3>New Arrivals</h3>
            <div>
            <div className='hero-icon'>
                <p>New</p>
                <img src={hero_icon} alt="" />
            </div>
            <p className='hero-icon-p'>Collection</p>
            <p className='hero-icon-p'>For Everyone</p>
            <div className="hero-button">
                <div>Latest Collection</div>
                <img src={arrow_icon} alt="" />
            </div>
            </div>
        </div>
        <div className='hero-right-side'>
            <img src={hero_image} alt="" />

        </div>


        
    </div>
  )
}

export default Hero