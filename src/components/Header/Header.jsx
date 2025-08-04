import React, { useContext } from 'react'
import style from './Header.module.css'
import { IoMoonOutline } from "react-icons/io5";
import { Link } from 'react-router-dom';

import { GoSun } from 'react-icons/go';
import { ThemeContext } from '../ThemeContextProvider/ThemeContextProvider';

export default function Header() {

   let {Theme , setTheme , toggleTheme}= useContext(ThemeContext)
   console.log(Theme)
  return <>
  
  <div className=" bg-white dark:bg-gray-800 dark:text-white py-5 shadow fixed z-50 top-0 left-0 right-0">
    <div className='container flex justify-between items-center'>
      <Link to={"/"}>
         <div><h2 className='font-bold text-2xl'>Where in the world?</h2></div>
      </Link>
          <div onClick={toggleTheme} className=' select-none flex gap-3 items-center cursor-pointer'>
                <span> {Theme=='light'?<IoMoonOutline />:<GoSun /> }  </span>
                <h3 className='font-semibold text-[18px]'> {Theme=="light"?"dark":"light"} mode </h3> 
              </div>
    </div>
  </div>
  </>
  
}

