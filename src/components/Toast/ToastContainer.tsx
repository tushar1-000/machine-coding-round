import React, { useState } from 'react'
import type { Toast, ToastType } from './toast.types'
import { Button } from '../ui/button'
import ToastItem from './ ToastItem'

export default function ToastContainer() {
    const [toasts, setToasts] =  useState<Toast[]>([])

    function addToast(type: ToastType ,  title: string){
            const toast = {
                id: crypto.randomUUID(),
                type,
                title
            }
            setToasts(prev => [...prev, toast])
    }

    function removeToast(id: string){
       setToasts(prev => prev.filter(toast => toast.id !== id))
    }
  return (
    <div className='border-2  border-red-400 w-md p-4  
'>
        <h1 className='text-center mb-4'>Toast Container</h1>
        <div className='flex justify-between gap-2'>
            <Button className='bg-green-500 hover:bg-green-600' onClick={()=>addToast('success' , 'Success')}>Success</Button>
            <Button className='bg-amber-500 hover:bg-amber-600'  onClick={()=>addToast('warning' , 'Warning')}>Warn</Button>
            <Button className='bg-blue-500 hover:bg-blue-600' onClick={()=>addToast('info' , 'Info')}>Info</Button>
            <Button className='bg-red-500 hover:bg-red-600' onClick={()=>addToast('error' , 'Error')}>Error</Button>
        </div>
        <div className='fixed top-4 right-4  z-50 flex flex-col gap-3'>
            {toasts.map( (toast)=>{
                return(
                    <div  key={toast.id}>
                        <ToastItem toast={toast} onClose={removeToast}/>
                    </div>
                )
            })}
        </div>
    </div>
  )
}


// export default function ToastContainer() {
//   const [toasts, setToasts] = useState<Toast[]>([])

//   function addToast(type: ToastType, title: string) {
//     setToasts(prev => [
//       ...prev,
//       { id: crypto.randomUUID(), type, title },
//     ])
//   }

//   function removeToast(id: string) {
//     setToasts(prev => prev.filter(t => t.id !== id))
//   }

//   return (
//     <>
//       {/* DEMO / CONTROLS (normal layout) */}
//       <div className="border-2 border-red-400 w-md p-4">
//         <h1 className="text-center mb-4">Toast Container</h1>

//         <div className="flex justify-between gap-2">
//           <Button onClick={() => addToast('success', 'Success')} className="bg-green-500">
//             Success
//           </Button>
//           <Button onClick={() => addToast('warning', 'Warning')} className="bg-amber-500">
//             Warn
//           </Button>
//           <Button onClick={() => addToast('info', 'Info')} className="bg-blue-500">
//             Info
//           </Button>
//           <Button onClick={() => addToast('error', 'Error')} className="bg-red-500">
//             Error
//           </Button>
//         </div>
//       </div>

//       {/* TOAST VIEWPORT (fixed) */}
//       <div className="fixed top-4 right-4 z-50 flex flex-col gap-3">
//         {toasts.map(toast => (
//           <ToastItem
//             key={toast.id}
//             toast={toast}
//             onClose={removeToast}
//           />
//         ))}
//       </div>
//     </>
//   )
// }

