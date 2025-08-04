import React, { useEffect, useState } from 'react'
import style from './CountryCard.module.css'
import { Card, CardActionArea, CardContent, CardMedia, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import {  ClipLoader, GridLoader } from 'react-spinners'
import axios from 'axios'
import useFetchdata from '../../Hooks/useFetchdata'

export default function CountryCard({searchValue , regionnValue}) {
  //  console.log(searchValue)

   
   const  fetchcountry = ()=>{
      let url = ""
      if(searchValue){
        url= `https://restcountries.com/v3.1/name/${searchValue}`
        
        return axios.get(url)
        .then(({data})=>{
          setisError(false)

            if(regionnValue){
            data = data.filter((country)=> country.region===regionnValue )
          console.log(data)
          
        }
     
         
        return data
        
         
        }).catch((error)=>{
          setisError(true)
          // console.log(error.response.data.message)
         return {error:error}
        })
      }
        
      else if(regionnValue){
         url= `https://restcountries.com/v3.1/region/${regionnValue}`
           return axios.get(url)
          .then(({data})=>{
            setisError(false)
            return data
          }).catch((error)=>{
            setisError(true)
            // console.log(error.response.data.message)
          return {error:error}
          })
      }

      else{
        url="https://restcountries.com/v3.1/all?fields=name,flags,region,population,capital"

        return axios.get(url)
        .then(({data})=>{
          return data
        }).catch((error)=>{
          // console.log(error.response.data.message)
         return {error:error}
        })
      }
    }

   let {isLoading , data:countries , isError , setisError  }= useFetchdata(fetchcountry , [searchValue,regionnValue]  )
   console.log(countries)
   
 
  return <>
  {isError || countries?.length==0 && <h2 className='mt-10  font-bold text-2xl'>  {isError || "Country is Not defined"}  </h2> }
   {isLoading? <div className='h-screen flex justify-center items-center'>  <GridLoader size={24} color='red' margin={4} /></div>:    
  <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-5 my-10 ">
  {countries?.map((country ,index)=> 
  <Card key={index} sx={{ maxWidth: 345 }}>
     <Link  to={`countrydetails/${country.name.common}`}>
      <div className='dark:bg-gray-800 dark:text-white'>
        <CardActionArea>
        <img src={country.flags.svg} className='h-48 object-cover' alt="" />
       
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
           {country.name.common}
          </Typography>
          <Typography variant="body2" >
            population: <span> {country.population} </span>
          </Typography>
          <Typography variant="body2" >
            Region: <span> {country.region} </span>
          </Typography>
          <Typography variant="body2" >
           Capital : <span> {country?.capital } </span>
          </Typography>
        </CardContent>
      </CardActionArea>
      </div>
     
     </Link>
    </Card>)}
 

  </div>}


  
 
  </>
  
}

