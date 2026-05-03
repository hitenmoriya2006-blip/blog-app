import React,{forwardRef,useId} from 'react'

const Input = forwardRef(({
    label,
    type = 'text',
    className = '',
    placeholder = '',
    ...props
},ref) =>{

    const id = useId();
    return (
        <div className='w-full flex flex-col gap-y-1 '>
            {
                label && <label className='text-white font-medium ml-1' htmlFor={id}>{label}</label>
            }
            <input type={type}
                id={id}
                className={`text-white border border-white rounded-lg  py-1 px-2
                ${className} `} 
                placeholder={placeholder}
                ref={ref}
                {...props}
                required />
        </div>
    )
})

export default Input