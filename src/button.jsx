import React from 'react'

function Button({title , convertCurrency}) {
  return (
    <div>
        <br />
        <button style={{backgroundColor:'green', color:'white'}} onClick={convertCurrency}>  {title} </button>
    </div>
  )
}

export default Button