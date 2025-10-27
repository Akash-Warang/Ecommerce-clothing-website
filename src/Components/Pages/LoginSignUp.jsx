import React from 'react'
import '../Pages/CSS/LoginSignUp.css'

export const LoginSignUp = () => {
  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>Sign Up</h1>
        <div className="loginsignup-fields">
          <input type="text" name="" id="" placeholder='Enter Your Name'  />
          <input type="email" name="" id="" placeholder='Enter Email Address' />
          <input type="password" name="" id="" placeholder='Enter Your Password' />
        </div>
        <button>Continue</button>
        <p className="loginsignup-login">Already Have an Account</p>
        <div className="loginsignup-agree">
          <input type="checkbox"  required />
          <p>By continuing,I agree to the Terms of use & Privacy Policy</p>
        </div>
      </div>
    </div>
  )
}
