export type ToastType = 'success' | 'info' | 'warning' | 'error';


export interface Toast{
    id: string,
    type: ToastType,
    title: string
}



export interface ToastItemProps{
    toast: Toast,
    onClose: (id:string)=>void
}