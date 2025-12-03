import Counter from "@/features/counter/counter";
import SecondCounter from "@/features/counter/SecondCounter";

const CounterPage = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Counter page</h1>
      <Counter />
      <SecondCounter />
    </div>
  );
};

export default CounterPage;
