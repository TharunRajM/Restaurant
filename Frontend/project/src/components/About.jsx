import React from 'react'
import { Link } from "react-router-dom";
import {HiOutlineArrowNarrowRight} from 'react-icons/hi'

const About = () => {
  return (
    <div className='about' id='about'>
      <div className="container">
        <div className="banner">
            <div className="top">
                <h1 className='heading'>ABOUT US</h1>
                <p>The only thing we're serious about is food </p>
            </div>
            <p className='mid'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate dolorum sint perspiciatis numquam facilis deleniti itaque quos animi id ipsum dicta sed esse modi enim deserunt mollitia rem, error tenetur iusto! Ab cupiditate molestiae sequi nesciunt enim temporibus eveniet eaque repellendus placeat veritatis, at minima tenetur harum soluta reiciendis delectus.
            </p>
            <Link to={"/"}> Explore Menu
              <span>
                <HiOutlineArrowNarrowRight/>
              </span>
            </Link>
        </div>
        <div className='banner'>
            <img src="/about.png" alt="about" />
        </div>
      </div>
    </div>
  )
}

export default About
