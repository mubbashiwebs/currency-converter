import React from 'react'

function InputBox({selectLabel,inputLabel,Currencies , setCurrencies ,amount , setAmount, selectAmount}) {
    console.log(selectAmount)
  return (
    <div>
        
        <label htmlFor="">{selectLabel}</label>
        <br />
        <select name="" defaultValue={'USD'} onChange={(e)=>setCurrencies(e.target.value)} id="">
            {Currencies.map((obj,index)=>{
                return(
                    
                    <option key={obj} value={obj}>{obj}</option>
                )
            })}
        </select>
        <br />
        <label htmlFor="">{inputLabel}</label>
        <br />
        <input type="text" value={amount} onChange={(e)=>setAmount(e.target.value)} name="" id="" />
    </div>
  )
}

export default InputBox
