import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="footerMain">
            <div className="footerContainer">
                <div className="footerSection">
                    <h3>MyApp</h3>
                    <p>Welcome to our platform. Building smooth and modern web applications for everyone.</p>
                </div>

                <div className="footerSection">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/login">Login</Link></li>
                        <li><Link to="/signup">Sign Up</Link></li>
                    </ul>
                </div>

                <div className="footerSection">
                    <h4>Contact Us</h4>
                    <p>Email: support@myapp.com</p>
                    <p>Phone: +1 234 567 890</p>
                </div>
            </div>

            <div className="footerBottom">
                <p>&copy; {new Date().getFullYear()} MyApp. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;