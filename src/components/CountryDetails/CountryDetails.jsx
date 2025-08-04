import React, { useEffect, useState } from 'react'
import style from './CountryDetails.module.css'
import Typography from '@mui/material/Typography'
import { MdOutlineKeyboardBackspace } from 'react-icons/md'
import { Button } from '@mui/material'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import {  GridLoader } from 'react-spinners'
import useFetchdata from '../../Hooks/useFetchdata'

export default function CountryDetails() {

     let {countryName} = useParams()
   const url = `https://restcountries.com/v3.1/name/${countryName}`

     const  fetchcountry = ()=>{
      setisLoading(true)
      return axios.get(url)
      .then(({data})=>{
        setisLoading(false)
        return data
      }).catch((error)=>{
        setisLoading(false)
        // console.log(error.response.data.message)
       return {error:error}
      })
       
      //  const {data} = await axios.get(url)
      //  if(!data.ok) throw new Error("Not found")
      //  return data
       }

     


   let {isLoading , data:countries , isError , setisLoading } = useFetchdata(fetchcountry , countryName)
  console.log(countries)


 

  return <>

     

    <div className="container my-5 shadow-2xl py-3 dark:bg-gray-800 dark:text-white  ">
   <Link to={"/"}>
   <button className='btn flex items-center gap-2 '>  <span> <MdOutlineKeyboardBackspace /> </span> Back </button>
   </Link>
   {isError? <h1 className='font-bold text-2xl mt-20'>{isError}</h1>:""}
   {isLoading? <div className='h-screen flex justify-center items-center'> <GridLoader size={24} color='red' /></div>: 
     
     <div>
    {countries?.map((country ,index)=>
    <div   className='grid grid-cols-1 lg:grid-cols-[1fr_2fr] my-8 items-center gap-10 '  key={index}>

    <div>
      <img src={country.flags.svg} alt="" />
    </div>
    <div>
      <h2 className='font-bold text-2xl'>{country.name.common}</h2>
      <div className='grid grid-cols-2 my-6'>
        <div className='*:pb-2' >
        <p className='font-medium'>Navite Name : <span className='text-gray-500'> {country?.name.nativeName?.prs?.common}</span></p>
        <p className='font-medium'>Population : <span className='text-gray-500'> {country?.population} </span></p>
        <p className='font-medium'>Region : <span className='text-gray-500'> {country?.region} </span></p>
        <p className='font-medium'> SubRegion : <span className='text-gray-500'> {country?.subregion} </span></p>
        <p className='font-medium'> Capital : <span className='text-gray-500'> {country?.capital} </span></p>

        </div>
        <div className='*:pb-2'>
            <p className='font-medium'>Top Level Domain: <span className='text-gray-500'> {country?.tld[0]} </span></p>
            <p className='font-medium'> currencies: <span className='text-gray-500'> {country?.currencies?.AFN?.name}</span></p>
            <p className='font-medium'>Language: <span className='text-gray-500'> {country?.languages?.prs} </span></p>

        </div>
      </div>
       
       <div className="flex items-center gap-8">
      <p > Border Countries:  </p>
     <Button sx={{textTransform:" capitalize"}} variant="outlined"> France</Button>
     <Button sx={{textTransform:" capitalize"}} variant="outlined">Germany</Button>
  

       </div>

    </div>
    </div>
    
    )}
    

   </div>
   
   
   }

   
    

  </div>
    

  
  </>
  
}

