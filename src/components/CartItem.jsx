import React from 'react'
import toast from 'react-hot-toast';
import { FcDeleteDatabase } from 'react-icons/fc'
import { useDispatch } from 'react-redux'
import { remove } from '../redux/slices/CartSlice';
import { MdDelete } from 'react-icons/md';

const CartItem = ({item, itemIndex}) => {

    const dispatch = useDispatch();
    const removeFromCart = () => {
        dispatch(remove(item.id));
        toast.error("Item Removed")
    }

  return (
    <div className='w-[100%] border-b-2 p-4 pb-6 border-slate-700'>
        <div className='flex gap-x-10 w-full'>
            
            <div className='w-[30%]'>
                <img src={item.image} className='w-full' />
            </div>
            <div className='w-[60%] flex flex-col justify-between'>
                <div className='flex flex-col gap-5'>
                <h1 className='text-xl text-slate-700 font-semibold'>{item.title}</h1>
                <h1 className='text-base text-slate-700 font-medium'>{item.description.split(" ").splice(0, 15).join(" ") + "..."}</h1>
                </div>
                <div className='flex justify-between'>
                    <p className='text-green-600 font-bold text-lg'>${item.price}</p>
                    <div onClick={removeFromCart} className='class=" bg-red-200 group hover:bg-red-400  transition-transform duration-300 cursor-pointer rounded-full p-3 mr-3"'>
                        <MdDelete className='text-red-700 group-hover:text-white'/>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default CartItem