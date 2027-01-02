import React from 'react'

function InputBox({
    label,
    type,
    className = "",
    ...props

}) {
  return (
    <div>
      {label && <label
        className=''
        htmlFor='inline-block mb-1 pl-1'
        >
        {label}
        </label>}

        <input
        type={type}
        className={`${className}`}
        {...props}
        ></input>
    </div>
  )
}

export default InputBox
