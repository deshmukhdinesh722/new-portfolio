import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import {
  createBrowserRouter,
  RouterProvider,
  createRoutesFromElements,
  Route
} from 'react-router-dom';
import About from './about/about.jsx';
import Herosection from './herosection/herosection.jsx';
import Portfolio from './portfolio/portfolio.jsx';
import Contact from './contact/contact.jsx';
import AdminHerosection from './Admin/herosection.jsx';
import AdminAbout from './Admin/about.jsx';
import AdminPortfolio from './Admin/portfolio.jsx';
import AdminContact from './Admin/contact.jsx';
import Comments from './Admin/comments.jsx';

const router=createBrowserRouter(
  createRoutesFromElements(
    <Route>
        {/* <Route path='/admin' element={<AdminHerosection/>}> */}
{/* </Route> */}

<Route path='admin' element={<AdminHerosection/>}>
{/* <Route path='/comments' element={<Comments/>} /> */}
    </Route>

<Route path='/comments' element={<Comments/>} />

    <Route path='/' element={<App/>}>
    
      <Route path='' element={<Herosection/>}/>
      <Route  path='about' element={<About/>}/>
      <Route  path='portfolio' element={<Portfolio/>}/>
      <Route  path='contact' element={<Contact/>}/>


    </Route>
    </Route>

  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
