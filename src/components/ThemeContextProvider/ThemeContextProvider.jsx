import React, { createContext, useEffect, useState } from 'react'
import style from './ThemeContextProvider.module.css'
   export let ThemeContext =  createContext()
export default function ThemeContextProvider({children}) {
  const [Theme, setTheme] = useState("light")



     
   const toggleTheme = ()=>{
    setTheme((prev)=>prev=="light"?"dark":"light")
  }
  return <ThemeContext.Provider value={{Theme , setTheme , toggleTheme}}>
  {children}
  
  </ThemeContext.Provider>
  
}

