import { useState } from 'react'

import './App.css'
import Home from './components/Home/Home'
import CountryDetails from './components/CountryDetails/CountryDetails'
import { createBrowserRouter, createHashRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import ThemeContextProvider from './components/ThemeContextProvider/ThemeContextProvider'


function App() {

   let router =  createHashRouter([{
    path:"/" , element:<Layout/> , children:[
      {index:true , element:<Home/>} ,
      {path:"countrydetails/:countryName" , element:<CountryDetails/> }
    ] 
   }])
 

  return (
    <>
    <ThemeContextProvider>
    <RouterProvider router={router}/>

    </ThemeContextProvider>

   
   


    </>
  )
}

export default App
