'use client'
import { useState } from "react";
import Header from './components/header.js';

function Footer() {
  return(
    <div>
      <p>This is Footer</p>
    </div>
  );
}

function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p>{count}</p>
      <button type='button' onClick={() => setCount(count+1)}>Increase</button>
      <button type='button' onClick={() => setCount(count-1)}>Decrease</button>
      <button type='button' onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default function Home() {
  return (
    <div >
      <Header></Header>
      <Counter initCount={10}></Counter>
      <Counter initCount={10}></Counter>
      <center>
      <h1><p>My Name is Phoom</p></h1>
      </center>
    </div>
  );
}
