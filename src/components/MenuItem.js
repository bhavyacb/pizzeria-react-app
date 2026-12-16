import React,{useState} from 'react'
import Counter from './Counter';
import { addToCart } from '../redux/slice/cartSlice';
import { useDispatch } from 'react-redux';

function MenuItem({image, name, price, pizza}) {
  const [showCounter, setShowCounter] = useState(false);
  const dispatch = useDispatch();

  function OnAddButtonClick() {
    dispatch(addToCart(pizza));
    setShowCounter(true);
  }

  function HandleSetShowCounter() {
    setShowCounter(false);
  }

  return (
    <div className="menuItem">
          <div style={{ backgroundImage: `url(${image})` }}> </div>
          <h1> {name} </h1>
          <p> $ {price} </p>  
          {
            showCounter ? <Counter pizza={pizza} showCountCallback={HandleSetShowCounter}/> : <button onClick = {OnAddButtonClick}>Add</button>
          }   
    </div>
  );
}

export default MenuItem
