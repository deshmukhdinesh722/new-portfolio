import { useState } from 'react'
import './App.css'
import Header from './header/header'

import Herosection from './herosection/herosection';
import Footer from './footer/footer';
import { Outlet } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <div className="h-full pr-0 lg:p-5 lg:m-20  lg:pr-15 lg: text-white lg:font-semibold lg:bg-[#222323] lg:rounded-3xl ">

   <Header/>

   <Outlet/>

   </div>
    <div>
  <Footer/>
 </div>
   </>
  )
}

export default App
