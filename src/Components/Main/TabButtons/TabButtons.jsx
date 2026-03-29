// import React, { useState } from 'react';

const TabButtons = ({tabSelected, setTabSelected, carts}) => {
    // const [tabSelected, setTabSelected] = useState("model")

    return (
        <div className="tabs tabs-box bg-white text-white flex justify-center gap-4 font-bold">
            <input
                type="radio"
                name="my_tabs_1"
                className={`tab rounded-full px-10 ${tabSelected === "model" ? "bg-linear-to-r from-pink-500 to-red-500" : ""}`}
                aria-label="Models"
                defaultChecked
                onClick={() => setTabSelected("model")}
            />

            <input
                type="radio"
                name="my_tabs_1"
                className={`tab rounded-full px-10 ${tabSelected === "cart" ? "bg-linear-to-r from-pink-500 to-red-500" : ""}`}
                aria-label={`Cart (${carts.length})`}
                onClick={() => setTabSelected("cart")}
            />
        </div>
    );
};

export default TabButtons;