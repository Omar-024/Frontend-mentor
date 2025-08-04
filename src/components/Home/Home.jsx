import React, { useEffect, useState } from 'react'
import style from './Home.module.css'
import Header from '../Header/Header'
import Filtration from '../Filtration/Filtration'
import WrapperCountry from '../WrapperCountry/WrapperCountry'
import CountryCard from '../countryCard/countryCard'
import axios from 'axios'
import useFetchdata from '../../Hooks/useFetchdata'

export default function Home() {
  const [searchItem, setSearchItem] = useState("")
  const [region, setRegion] = useState("")


  

  return <>
  <div className='flex flex-col gap-10 bg-[#EEEEEE]  dark:bg-black dark:text-white  min-h-screen overflow-hidden py-5 '>

  
  <main className='container dark:bg-gray-800  dark:text-white py-3 shadow-lg rounded-xl' >
    <Filtration onsearchchange={setSearchItem} searchValue={searchItem} onRegionchange={setRegion} regionnValue={region} />

        <CountryCard searchValue={searchItem} regionnValue={region} />

   
    
    
    
  </main>
  </div>
  
  
  
  </>
  
}

