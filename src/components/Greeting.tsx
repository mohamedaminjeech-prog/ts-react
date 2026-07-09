import { useState } from "react";

interface GreetingProps {
  name: string;
  year: number;
}

const Greeting = ({ name, year }: GreetingProps) => {
    const [rate, setRate] = useState<number>(0);
  return (
    <div className="p-4 bg-gray-100 rounded-lg shadow-md text-center w-64 mx-auto mt-10">
      Hello, {name}! Welcome to {year}.
      <p className="mt-2">Rate: {rate}</p>
      <div className="flex justify-center gap-4 mt-4">
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={() => setRate(rate + 1)}>
          +
        </button>
        <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded" onClick={() => setRate(rate - 1)}>
          -
        </button>
      </div> 
    </div>
  );
};

export default Greeting;
