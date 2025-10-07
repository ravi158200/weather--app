import React from 'react'
import WeatherBackground form './component/WeatherBackground'

const App = () => {
  // this function will check weather exists and returns on objects
  const getWeatherCondition = () => weather && ({
    main: weather.weather[0].main,
    isDay: Date.now() /1000 > weather.sys.sunrise && Date.now() / 1000 < weather.sys.sunset
  });
  return (
    <div className='min-h-screen'>
    <WeatherBackground condition = {getWeatherCondition()}/>

    <div className ='flex items-center justify-center p-6 min-h-screen'>
    <div className= 'bg-transparent backdrop-filter backdrop-blur-md rounded-xl shadow-2xl p-8 max-w-md text-white w-full border border-white/30 relative z-10'>

    <h1 className='text-4xl font-extrabold text-center mb-6'>
    weather App
    </h1>
    </div>

    </div>
    </div>
  )
}

export default App







// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
