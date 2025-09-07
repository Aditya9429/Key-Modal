import React, { useState } from 'react'
import { RxCross1 } from "react-icons/rx";

export default function Modal(){
    const [open,setOpen] = useState(false);
    return (
        <div>
            <div className='flex items-center justify-center min-h-screen'>
                <button onClick={() => setOpen(true)} className='text-white bg-blue-400 px-2 py-3 rounded-2xl'>Open Modal</button>
            </div>
            {
                open == true && (
                    <>
                    <div className='fixed inset-0 bg-purple-600 bg-opacity-400 z-40' onClick={() => setOpen(false)}></div>
                    <div className='fixed top-1/2 left-1/2  transform -translate-x-1/2 -translate-y-1/2 mx-auto w-400px z-50 bg-white rounded-2xl '>
                        <div className='flex items-center justify-between p-5'>
                            <h1 >Modal</h1>
                            <RxCross1 onClick={() => setOpen(false)}/>
                        </div>
                        <p className='p-5'>This is a Modal PopUp-Box</p>
                    </div>
                    </>
                )
            }
        </div>
    )
}