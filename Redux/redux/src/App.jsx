import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import './App.css';
import {
  decrement,
  increment,
  increseByAmount,
} from './redux/features/counterSlice';

function App() {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);

  const [num, setNum] = useState(5);

  return (
    <div>
      <h1>Count: {count}</h1>

      <div>
        <button onClick={() => dispatch(increment())}>Increment</button>
        <button onClick={() => dispatch(decrement())}>Decrement</button>
        <input
          type="number"
          value={num}
          onChange={(e) => setNum(e.target.value)}
        />
        <button onClick={() => dispatch(increseByAmount(Number(num)))}>
          Increse By Amount
        </button>
      </div>
    </div>
  );
}

export default App;
