import { useState } from 'react'
import Input from './components/Input'
import TodoCard from './components/TodoCard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Input />
        <TodoCard />
      </div>
    </>
  )
}

export default App
