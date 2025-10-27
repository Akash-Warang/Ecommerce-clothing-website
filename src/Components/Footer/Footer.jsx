import React from 'react'
import footer_image from '../assets/logo_big.png'
import instagram from '../assets/instagram_icon.png'
import pintrest from '../assets/pintester_icon.png'
import whatsapp from '../assets/whatsapp_icon.png'
import '../Footer/Footer.css'

const Footer = () => {
  return (
    <div className='footer'>
        <div className='footer-logo'>
            <img src={footer_image} alt="" />
            <p>SHOPPER'S CART</p>
        </div>

        <ul className="footer-links">
            <li>Company</li>
            <li>Products</li>
            <li>About</li>
            <li>Contact</li>
            <li>Offices</li>
        </ul>
        <div className='footer-social-icons'>
            <div className="footer-icon">
                <img src={instagram} alt="" />
            </div>
            <div className="footer-icon">
                <img src={pintrest} alt="" />
            </div>
            <div className="footer-icon">
                <img src={whatsapp} alt="" />
            </div>
        </div>
        <div className="copyright">
            <hr />
            <p>copyright @2025 All Rights Resevred</p>
        </div>
    </div>
  )
}

export default Footer