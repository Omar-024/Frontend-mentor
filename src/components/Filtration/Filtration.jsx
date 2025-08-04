import React, { useState } from 'react'
import style from './Filtration.module.css'
import { IoIosSearch } from 'react-icons/io'




export default function Filtration({searchValue , onsearchchange , regionnValue , onRegionchange}) {

  
  
  const regions=[
   {
    id:1 ,
     name:"Africa"
   } ,
   {
    id:2 ,
     name:"Asia"
   } ,
   {
    id:3 ,
     name:"Europe"
   } ,
   {
    id:4 ,
     name:"Americas"
   } ,
   {
    id:5 ,
     name:"oceania"
   } ,
  ]
  return <>
  
   <div className='flex lg:flex-row  justify-between items-center  flex-col gap-5  dark:bg-gray-800 dark:text-white  '>
    <label htmlFor="search" className=' flex items-center gap-2 w-full shadow-lg md:w-1/3 py-3 px-3 bg-white dark:bg-gray-800 dark:border-gray-800 dark:text-white'>
   
    <IoIosSearch className='cursor-pointer' />
    <input 
     onChange={(e)=>{
      onsearchchange(e.target.value)
      console.log(e.target.value)

     }}
     value={searchValue}
    type='text' id='search' placeholder='search...' className='outline-none  w-full'/>
   </label>
    
    
    <div className=' pl-0  md:w-1/4 w-full  dark:bg-gray-800 dark:text-white  '>
      
            <select name="" 
              
            value={regionnValue}
              onChange={(e)=>{
                onRegionchange(e.target.value)
                 console.log(e.target.value)
              }}
            id="" className=' w-1/2 mx-0! md:w-full outline-none shadow-lg p-3 bg-white dark:bg-gray-800 dark:text-white'>
            
          <option disabled hidden value="">Filter by Region</option>
            {regions.map((region , index)=> <option value={region.name} key={region.id}>
              {region.name}
            </option>)}
            </select> 

    </div>
  
    

 
  





   </div>
  </>
  
}

