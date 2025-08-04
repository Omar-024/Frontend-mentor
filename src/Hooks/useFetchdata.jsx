import axios from "axios"
import { useEffect, useState } from "react"



export default function useFetchdata( fetchfn , dependencies ) {
     const [isLoading, setisLoading] = useState(false)
     const [data, setdata] = useState(null)
      const [isError, setisError] = useState(false)
       
  
      const getCountries =  async ()=>{
        setisLoading(true)
      
       
               const result =  await fetchfn()
                   console.log(result)
                   if(result.error){
                      setisLoading(false)
                       setdata([])
                       
                        console.log(result.error.response.data.message)
                    setisError(result.error.response.data.message)
                                        
                }
                   else{
                    setisLoading(false)
                    setdata(result)
                   }
      
     }
   
  

  useEffect( ()=>{
    getCountries()
  } ,[...dependencies])  
  
  
  return {isLoading , data ,isError , setisError , setisLoading}
}
