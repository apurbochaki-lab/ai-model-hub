import React, { use } from 'react';
import ModelCard from './ModelCard';

const modelData = fetch('/modelData.json').then(res => res.json())
// console.log(modelData)

const Models = ({ carts, setCarts }) => {
    const models = use(modelData);
    // console.log(models)d
    return (
        <div className='max-w-7xl mx-auto'>
            <div className='m-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>
                {
                    models.map(model => <ModelCard
                        key={model.id}
                        model={model}
                        carts={carts}
                        setCarts={setCarts}
                    ></ModelCard>)
                }
            </div>
        </div>
    );
};

export default Models;