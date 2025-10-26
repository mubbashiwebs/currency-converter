import {useEffect, useState} from "react"
import axios from 'axios';

function useCurrencyInfo(currency){
    const [data, setData] = useState({})
    const [isDataExist , setDataExist] = useState(false)

    useEffect(()=>{

     
    }, [currency])

   
 

}

export default useCurrencyInfo