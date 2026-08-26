import { useState } from 'react';
import Section from '../components/Section.jsx';

export default function Challenge02Counter() {
  const [count, setCount] = useState(0);

  return (
    <Section title=" The Counter " description="add your count number here .">
      <div className="centered-demo">
        <div className="counter-value">{count}</div>
        <div className="button-row">
          <button onClick={() => setCount((value) => value + 1)}>Increment</button>
          <button onClick={() => setCount((value) => Math.max(0, value - 1))}>Decrement</button>
          <button onClick={() => setCount(0)}>Reset</button>
        </div>
      </div>
    </Section>
  );
}
