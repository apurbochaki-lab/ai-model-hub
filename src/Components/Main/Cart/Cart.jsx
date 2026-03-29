import React from 'react';
import { ImCross } from 'react-icons/im';
import { toast } from 'react-toastify';

const Cart = ({ carts, setCarts }) => {

    const handleDeleteCart = (cart) => {
        const filteredCart = carts.filter(item => item.title !== cart.title)
        setCarts(filteredCart)
    }
    // Total Price Sum
    // let totalPrice = 0;
    // for (const cart of carts) {
    //     totalPrice = totalPrice + cart.price
    // }

    // Syntax : array.reduce((accumulator, currentValue) => {logic}, initialValue)
    const totalPrice = carts.reduce((total, item) => total + item.price, 0);

    const handlePayment = () => {
        if (carts.length === 0) {
            toast.error("Add products to cart first!")
            return;
        }
        setCarts([])
        toast.success("All are listed for order!")
    }

    return (
        <div className='max-w-[1200px] mx-auto'>
            <h2 className='text-3xl font-bold'>Your Cart:</h2>

            {
                carts.length === 0
                    ? <h2 className='text-center mt-10 text-2xl font-bold'>No items here...</h2>
                    : <div>
                        {
                            carts.map(cart => {
                                return <div className='border border-gray-300 shadow-md bg-base-300 p-4 rounded-2xl m-5 md:flex justify-between items-center' key={cart.id}>
                                    {/* Left side */}
                                    <div className='flex items-center gap-3 '>
                                        <div className='shadow-md bg-zinc-50 rounded-lg p-2'>
                                            <img className='h-auto w-auto' src={cart.image} alt="" />
                                        </div>
                                        <div className='space-y-2'>
                                            <h2 className='text-2xl font-bold'>{cart.title}</h2>
                                            <p className='w-120'>{cart.description}</p>
                                        </div>
                                    </div>

                                    {/* Right Side */}
                                    <div className='flex justify-between md:justify-start items-center gap-4 mt-5 md:mt-0'>
                                        <h2 className='text-3xl font-bold'>${cart.price}/month</h2>
                                        <button onClick={() => handleDeleteCart(cart)} className='btn text-lg text-red-500'><ImCross /></button>
                                    </div>
                                </div>
                            })
                        }
                    </div>
            }
            <div className='mt-15 bg-black text-white text-3xl font-bold p-5 m-5 rounded-xl flex justify-between items-center py-7'>
                <h2>Total</h2>
                <h2 className='text-orange-500'>${totalPrice}</h2>
            </div>

            <div className='flex justify-center py-5 mb-10'>
                <button
                    className="btn w-[500px] bg-[#FB2C36] text-white text-2xl py-7 rounded-xl"
                    onClick={handlePayment}
                >Proceed to Checkout
                </button>
            </div>
        </div>
    );
};

export default Cart;