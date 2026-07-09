import Counter from "./components/Counter"
import Greeting from "./components/Greeting"

const App = () => {
  return (
    <div>
      <Greeting name="World" year={new Date().getFullYear()} />
      <Counter year={new Date().getFullYear()} />
    </div>
  )
}

export default App