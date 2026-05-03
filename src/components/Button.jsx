import React from 'react'

const Button = ({
    children,
    className = '',
    type = '',
    ...props
}) => {
    return <button
        type={type}
        className={`border-white  border rounded-lg text-white  bg-transparent px-4 py-1 font-medium
                      hover:bg-neutral-900  hover:text-white ${className}`}
        {...props}
    >{children}
    </button>
}

export default Button;