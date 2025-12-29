import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import VirtualList from './components/VirtualList'
import InfiniteScroll from './components/InfiniteScroll'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <VirtualList />
       */}
      <InfiniteScroll />
    </>
  )
}

export default App
