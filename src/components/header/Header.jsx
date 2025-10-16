import React  from 'react'
import "../header/Header.css"

const Header = () => {
  return (
    <div>
      
        <div className="container">
            <div className="header">
                <h1>LOGO</h1>
                <div className="header-nav">
                    <Link to={"/"}>Home</Link>
                    <Link to={"/about"}>About</Link>
                    <Link to={"/contact"}>Contact</Link>
                </div>
            </div>
        </div>

    </div>
  )
}

export default Header 