import React, { useContext } from 'react'
import style from './Layout.module.css'
import { Outlet } from 'react-router-dom'
import Header from '../Header/Header'
import { ThemeContext } from '../ThemeContextProvider/ThemeContextProvider'

    
export default function Layout() {

    let{Theme} =useContext(ThemeContext)
  return <>
  <div className={`${Theme=="dark"? "dark": ""}  `}>

  <Header/>
  </div>
   <div className={`${Theme=="dark"? "dark": ""} pt-18 dark:bg-black dark:text-white h-screen `}>
     <Outlet/>
   </div>
    
  
  </>
  
}

