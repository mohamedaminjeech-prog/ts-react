import { Component } from "react";
interface CounterState {
  count: number;
}
interface CounterProps {
  year: number;
}
class Counter extends Component<CounterProps, CounterState> {
  constructor(props: CounterProps) {
    super(props);
    this.state = {
      count: 0,
    };
  }
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };
  render(){
    return (
      <div className="p-4 bg-gray-100 rounded-lg shadow-md text-center w-64 mx-auto mt-10">
        <div className="mb-4">
          <p>Count: {this.state.count}</p>
          <p>Year: {this.props.year}</p>
        </div>
        <button
          onClick={this.increment}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Increment
        </button>
      </div>
    );
  }
}
export default Counter;
