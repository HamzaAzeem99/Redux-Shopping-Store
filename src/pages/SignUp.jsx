import React, { useEffect } from 'react'
import "./Login.css"
import { Link, useNavigate } from 'react-router-dom'
import { ArrowBigLeft } from 'lucide-react'
function SignUp() {
    const navigate = useNavigate()

    function handleSignUp() {
        localStorage.setItem("token", Math.round(100000000 * Math.random(1000 * 90000)))
        navigate("/")
    }
    useEffect(() => {
        localStorage.getItem("token") ? navigate("/") : navigate("/signup")
    }, [])
    return (
        <>
            <div className="back" onClick={() => navigate("/")}>
                <ArrowBigLeft color='#fff' />
            </div>
            <h1>Join Now With Us!</h1>
            <div class="formMain">
                <div class="form">
                    <h2>Create Account</h2>
                    <input type="text" placeholder="Enter Username" />
                    <input type="password" placeholder="Enter Password" />
                    <p>I have already an account <Link to={"/login"}>Login</Link></p>
                    <button onClick={handleSignUp}>Create Account</button>
                </div>
            </div>

        </>
    )
}

export default SignUp
