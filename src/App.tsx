import { memo } from 'react';
import { lazy, Suspense } from "react";
import { Link, useRoutes } from "react-router-dom";


const Home = lazy(() => import("./pages/home/"));
const About = lazy(() => import("./pages/about"))
const Contact = lazy(() => import("./pages/contact"))
const Phone = lazy(() => import("./pages/phone"))
const Country = lazy(() => import("./pages/country"))




const App = () => {
  return (
    <div className=" text-center p-[30px] bg-[#b2d6b2] h-[80px]">
      <div className='container flex justify-center gap-[20px] '>
      <Link to={"/"}>Home</Link>
      <Link to={"/contact"}>Contact</Link>
      <Link to={"/about"}>About</Link>
      <Link to={"/phone"}>Phone📞</Link>
      <Link to={"/country"}>Country</Link>
      </div>


      


        <Suspense fallback={<div>Loading...</div>}>
        {useRoutes
        ([
          {path:"/", element:<Home/>},
          {path:"/about", element:<About/>},
          {path:"/contact", element:<Contact/>},
          {path:"/phone", element:<Phone/>},
          {path:"/country", element:<Country/>},

          

        ])}
        </Suspense>
    </div>
  );
};

export default memo(App);