import React from 'react'
import "./Navbar.css"
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Menu, ShoppingCart } from 'lucide-react'
function Navbar() {
    const count = useSelector((state) => state.counter.value)
    const dispatch = useDispatch()
    const navigate = useNavigate()


    function handleAuth() {
        let token = localStorage.getItem("token")
         if (token) {
            localStorage.removeItem("token")
            window.location.reload()
         }else{
            navigate("/signup")
         }
    }
    return (
        <div>
            <nav>
                <div className="logo">
                    <span>M</span>
                </div>
                <div className="list">
                    <ul>
                        <li><a href="#">Home</a></li>
                        <li><a href="">Products</a></li>
                        <li><a href="">Service</a></li>
                        <li><a href="">Contact</a></li>
                    </ul>
                </div>
                <div className="cartAndButtons">
                    <button><ShoppingCart color='#000' /> <span className='cartCount'>{localStorage.getItem("count")}</span></button>
                    <button onClick={() => navigate("/login")} style={{ display: localStorage.getItem("token") ? "none" : "block" }}>Login</button>
                    <button onClick={handleAuth}>{localStorage.getItem("token") ? "Logout" : "Sign Up"}
                    </button>
                </div>
                <div className="menu">
                    <Menu />
                </div>
            </nav>
        </div>
    )
}

export default Navbar