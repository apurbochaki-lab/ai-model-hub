import React, { useState } from 'react';
import { toast } from 'react-toastify';

const ModelCard = ({ model, carts, setCarts }) => {
    const [isSubscribe, setIsSuscribe] = useState(false)

    const handleSubscribe = () => {
        setIsSuscribe(true)

        const isExist = carts.find(cart => cart.title === model.title)
        if(!isExist) {
            setCarts([...carts, model])
            toast.success(`${model.title} added to the cart`)
        } else {
            toast.warn(`${model.title} is already in cart.`)
            return;
        }
    }

    return (
        <div className='border border-gray-300 shadow-lg rounded-2xl'>
            <div className='bg-base-300 rounded-t-2xl'>
                <img className='p-8 mx-auto w-[220px] h-auto' src={model.image} alt="" />
            </div>

            <div className='space-y-7 p-6'>
                <h2 className='text-3xl font-bold'>{model.title}</h2>
                <p className='text-gray-400'>{model.description}</p>
                <h2 className=''><span className='text-3xl font-bold'>${model.price}</span>/month</h2>

                <button
                    className="btn bg-red-500 hover:bg-red-700 rounded-xl py-8 text-white text-lg
                                 font-bold w-full"
                    onClick={() => handleSubscribe()}>
                    {isSubscribe ? "Subscribed" : "Subscribe Now"}
                </button>
            </div>
        </div>
    );
};

export default ModelCard;