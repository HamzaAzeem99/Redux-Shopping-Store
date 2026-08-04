import React, { useEffect } from 'react'
import "./Login.css"
import { Link, useNavigate } from 'react-router-dom'
import { ArrowBigLeft } from 'lucide-react'
function Login() {
    const navigate = useNavigate()

    function handleLogin() {
        localStorage.setItem("token", Math.round(100000000 * Math.random(1000 * 90000)))
        navigate("/")
    }
    useEffect(() => {
        localStorage.getItem("token") ? navigate("/") : navigate("/login")
    }, [])
    return (
        <>
            <div className="back" onClick={()=> navigate("/")}>
                <ArrowBigLeft color='#fff'/>
            </div>
            <h1>Welcome Back!</h1>
            <div class="formMain">
                <div class="form">
                    <h2>Login</h2>
                    <input type="text" placeholder="Enter Username" />
                    <input type="password" placeholder="Enter Password" />
                    <p>Don't have an account <Link to={"/signup"}>SignUp</Link></p>
                    <button onClick={handleLogin}>Submit</button>
                </div>
            </div>

        </>
    )
}

export default Login
