"use client";

import { useCounterStore } from "../store/counterStore";

const SecondCounter = () => {
  const count = useCounterStore((state) => state.count);
  return (
    <div>
      SecondCounter
      <div>some counter : {count}</div>
    </div>
  );
};

export default SecondCounter;
