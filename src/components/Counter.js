import React, {useState} from 'react'
import { addToCart, removeFromCart } from '../redux/slice/cartSlice';
import { useDispatch } from 'react-redux';

function Counter({ pizza, showCountCallback }) {

    const [count, setCount] = useState(1);
    const dispatch = useDispatch();

    function Increment() {
        setCount(count + 1);
        dispatch(addToCart(pizza));
    }
    function Decrement() {
        if(count === 1) {
            dispatch(removeFromCart(pizza.id));
            showCountCallback();
            return;
        }
        if (count > 0)
        {
            setCount(count - 1); 
        }
    }
  return (
    <div>
        <span> 
            <button onClick = {Decrement} >-</button>
            {count} 
            <button onClick = {Increment}>+</button>
        </span>
    </div>
  )
}

export default Counter
