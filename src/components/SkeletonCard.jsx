import React from 'react'
import { Skeleton } from "@/components/ui/skeleton"

export const SkeletonCard = () => {
  return (
    
      <div className=' h-auto w-[340px] rounded-lg '>
                            <div className='h-40  w-full rounded-t-lg'><Skeleton className='h-40  w-full' /></div>
                           <div className='my-4 mx-4 flex flex-col gap-y-1'>
                               <p className='text-center  h-fit  py-0.5 px-2 rounded-lg w-fit'><Skeleton  className='h-4  w-18' /></p>

                               <div className='space-y-4'>
                                 <h1 className=' text-lg '><Skeleton  className='h-10  w-60' /></h1>

                                <div className=' h-auto text-md space-y-2'>
                                    <Skeleton  className='h-6 w-[290px]' />
                                    <Skeleton className='h-6 w-[290px]' /> 
                                </div>
                               </div>
                               

                                <div className='flex items-center my-2 justify-between'>
                                    <div className='flex gap-4 items-center'>
                                        <div className=' rounded-full h-8 w-8'>
                                            <div  className='rounded-full' ><Skeleton className='rounded-full h-10 w-10'/></div>
                                        </div>
                                        <h1 className=''><Skeleton className='h-8 w-18'/></h1>
                                    </div>
                                    <div ><Skeleton className='h-8 w-18'/></div>
                                </div>
                           </div>
                        </div>
  )
}
