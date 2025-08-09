import { useState } from 'react'
import NoticeCalendar from './components/Calendar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <NoticeCalendar/>
    </div>
  )
}

export default App
