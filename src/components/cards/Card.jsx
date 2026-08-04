import React from 'react'
import "./Card.css"
import { useDispatch, useSelector } from 'react-redux'
import { increment } from '../../features/counter/counterSlice'
function Card({ img, name, price }) {

  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  function handleCount() {
    dispatch(increment())
    localStorage.setItem("count", count + 1)
  }
  return (
    <div>
      <div className="card">
        <img src={img} alt="" />
        <div className="info">
          <h3>{name}</h3>
          <b>Price: </b><span>{price + "$"}</span>
        </div>
        <div className="btns">
          <button onClick={handleCount}>Add To Cart</button>
          <button>WishList</button>
        </div>
      </div>
    </div>
  )
}

export default Card
