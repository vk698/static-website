import React from 'react'
import Header from './Components/Header'
import Home from './Components/Home'
import About from './Components/About'
import Whoitrain from './Components/Whoitrain'
import Method from './Components/Method'
import TSP from './Components/TSP'
import WMCS from './Components/WMCS'
import CAS from './Components/CAS'
import BOOKNOW from './Components/BOOKNOW'
import Bottom from './Components/Bottom'
import { Route, Routes } from 'react-router-dom'

export default function App() {
  return (
    <div>
     
  <Header/>
    <Routes>
      <Route path='/' element={<Home/>} />
    </Routes>
  <Home/>
  <About/>
  <Whoitrain/>
  <Method/>
  <TSP/>
  <WMCS/>
  <CAS/>
  <BOOKNOW/>
  <Bottom/>
    </div>
  )
}

// import React from 'react'
// import { Route, Routes } from 'react-router-dom'
// // import Home from './pages/Home'
// import Home from './Components/Home'

// export default function App() {
//   return (
//     <Routes>
//       <Route path='/' element={<Home/>} />
//     </Routes>
//   )
// }
