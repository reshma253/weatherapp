import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import WeatherApp from './weather_app/Weather'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    < WeatherApp />
    </>
  )
}

export default App
