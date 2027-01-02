import React from 'react'

function Button({
    className,
    children,
    ...props
}) {
  return (
    <div>
      <button
      className={`${className}`}
      {...props}
      >
        {children}
      </button>
    </div>
  )
}

export default Button
