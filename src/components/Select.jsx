import React, { forwardRef } from 'react'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
    SelectLabel
} from "@/components/ui/select"

const SelectComponent = forwardRef(({
    label,
    options,
    className,
    ...props
}, ref) => {

    return (

        <div className='flex flex-col gap-y-2'>
            {
                label && <label className='textmd font-medium text-zinc-300'>{label}</label>
            }
            <Select>
                <SelectTrigger className="w-full max-w-48">
                    <SelectValue placeholder="select status" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>status</SelectLabel>
                        {
                            options.map((opt) =>(
                                <SelectItem value={opt}>{opt}</SelectItem>
                            ))
                        }
                       
                        
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
    )
})

export default SelectComponent