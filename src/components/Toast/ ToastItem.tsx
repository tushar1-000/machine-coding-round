
import { useEffect } from 'react'
import { Button } from '../ui/button'
import type { ToastItemProps, ToastType } from './toast.types'

type ToastStyles = Record<ToastType ,  string>

const toastStyle:ToastStyles = {
    success: 'bg-green-500 hover:bg-green-600',
    warning: 'bg-amber-500 hover:bg-amber-600' ,
    error:'bg-red-500 hover:bg-red-600' ,
    info:  'bg-blue-500 hover:bg-blue-600',
}


export default function ToastItem({toast, onClose}: ToastItemProps) {
    useEffect(()=>{
        const timer =  setTimeout(()=>{
            onClose(toast.id)
        },4000)
        return ()=>{clearTimeout(timer)}
    },[onClose, toast.id])
    
    return (
        <div className= {`flex gap-8 justify-between items-center p-2  rounded-md  shadow w-[320px] max-w-[90vw]
  ${toastStyle[toast.type]} `}   >
            
                <span className='text-white'>
                    {toast.title}

                </span> 
            
            <Button onClick={() => onClose(toast.id)}>X</Button>
        </div>
    )
}
