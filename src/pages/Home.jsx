// import React from 'react'
// import Logo from "../assets/logo.png"
// import Nav_Drop from "../assets/nav-drop.png"
// import DrawKit from "../assets/DrawKit.png"
// import Man from "../assets/man.png"
// import "./Home.css"
// function Home() {
//     return (
//         <div>
//             <nav>
//                 <div className="logo">
//                     <img src={Logo} alt="" />
//                 </div>
//                 <div className="dropDown">
//                     <img src={Nav_Drop} alt="" />
//                 </div>
//             </nav>
//             <main>
//                 <p className='shortP'>risus praesent vulputate. </p>
//                 <p className='longP'>Cursus Consequat Tristique.|</p>
//                 <div className="btn-sec">
//                     <button>Cursus Integer</button>
//                     <button>Integer Consequat </button>
//                     <button>Tellus Euismod Pellentesque</button>
//                     <button>Aliquot Tristique</button>
//                     <button>Pellentesque Tempus</button>
//                     <button>Mauris Fermentum Praesent</button>
//                 </div>
//                 <div className="mainbtn">
//                     <button><span>Lorem Ipsum </span><span>&rarr;</span></button>
//                 </div>
//             </main>

//             <div className="yellow-div">
//                 <div className="left">
//                     <p className='vitae'>Phasellus a vitae <br />iaculis magna eleifend pulvinar velit odio.</p>
//                     <p>Vulputate et vulputate suspendisse natoque! <br />Euismod magna id purus eget nunc ligula suspendisse dui netus. Condimentum blandit rutrum at mauris enim pulvinar duis etiam duis vulputate et vulputate suspendisse natoque id tellus consectetur pulvinar et. </p>
//                     <button><span>Lorem Ipsum </span><span>&rarr;</span></button>

//                 </div>
//                 <div className="right">
//                     <img src={DrawKit} alt="" />
//                 </div>
//             </div>
//             <div className="white-div">
//                 <div className="left">
//                     <p className='vitae'>What our customers thought?</p>
//                     <p>Euismod magna id purus eget nunc ligula suspendisse dui <br /> netus. Condimentum blandit rutrum at mauris enim pulvinar <br /> duis etiam duis. </p>
//                     <p className='vitaea'>Holly Davidson</p>

//                 </div>
//                 <div className="right">
//                     <img src={Man} alt="" />
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Home



import React from 'react'
import Navbar from '../components/navbar/Navbar'
import "./Home.css"
import Card from '../components/cards/Card'
import Footer from '../components/footer/Footer'

function Home() {
    return (
        <div>
            <header>
                <Navbar />
            </header>
            <div className="main">
                <p>Shopping <br /> Center</p>
                <div className="btns">
                    <button>Join Now</button>
                    <button>Start Shopping</button>
                </div>
            </div>

            <h1>Products</h1>
            <div className="cards">
                <Card img={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSamflFC-Labo67-oRckohyVcvxrfF6jIxknLmXr2iCrGhnsBw0hqx0pDmz&s=10"}
                    name={"Iron Man Suit"}
                    price={2000} />
                <Card
                    img={"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"}
                    name={"iPhone 16 Pro"}
                    price={249999}
                />

                <Card
                    img={"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"}
                    name={"Nike Air Max"}
                    price={18999}
                />

                <Card
                    img={"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"}
                    name={"Smart Watch"}
                    price={14999}
                />

                <Card
                    img={"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"}
                    name={"Wireless Headphones"}
                    price={9999}
                />

                <Card
                    img={"https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500"}
                    name={"Gaming Keyboard"}
                    price={7999}
                />

                <Card
                    img={"https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500"}
                    name={"Gaming Mouse"}
                    price={3999}
                />

                <Card
                    img={"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWFjYm9vayUyMHByb3xlbnwwfHwwfHx8MA%3D%3D"}
                    name={"MacBook Pro"}
                    price={349999}
                />

                <Card
                    img={"https://images.unsplash.com/photo-1503602642458-232111445657?w=500"}
                    name={"Travel Backpack"}
                    price={5999}
                />

                <Card
                    img={"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500"}
                    name={"DSLR Camera"}
                    price={129999}
                />
            </div>
            <Footer/>
        </div>
    )
}

export default Home