import React, { useEffect , useState } from 'react'
import axios from 'axios';
import InputBox from './inputBox';
import Button from './button';
function CurrencyConverter() {
    const host = 'api.frankfurter.app'
    const [currencies, setCurrencies] = useState([])
    const [from , SetFrom ] = useState('usd')
    const [to , SetTo] = useState('inr')
    const [amount , setAmount] = useState(1)
    const [convertedAmount , setConvertAmount] = useState()

    const fetchCurrencies = async () => {

        var res = await axios.get(`https://${host}/currencies`)
        var data = await res.data
        var options = Object.keys(data)
        setCurrencies(options)
        console.log(data)
        console.log(options)

    }
useEffect(()=>{
    fetchCurrencies()
},[] )


const Swapping = ()=>{
    console.log(123)
    // setAmount(convertedAmount)
    // setConvertAmount(amount)
    console.log(to)
    console.log(from)
    SetFrom(to)
    SetTo(from)
    console.log(to)
    console.log(from)
}

    const convertCurrency = ()=>{
        const host = 'api.frankfurter.app'
        axios.get(`https://${host}/latest?amount=${amount}&from=${from}&to=${to}`)
        .then((res)=>{
            console.log(res.data.rates)
    // set(res.data.rates)
    // setDataExist(true)
        })
    }

    return (
        <div>
            <InputBox selectLabel = 'from' inputLabel = 'Amount' Currencies = {currencies} setCurrencies= {SetFrom} amount = {amount} setAmount={setAmount} selectAmount={from} />
        < Button title = 'Swap' onclick = {Swapping} />
           <InputBox selectLabel = 'to' inputLabel = 'Converted Amount' Currencies = {currencies} setCurrencies= {SetTo} amount = {convertedAmount} setAmount={setAmount} selectAmount={to} />
           <Button title = 'Convert' convertCurrency = {convertCurrency} />

        </div>
    )
}

export default CurrencyConverter