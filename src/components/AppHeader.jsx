import React from 'react';
import { CheckSquare } from 'lucide-react';

const AppHeaders = () => {
    return (
       <header className='flex item-center justify-between mb-8'>

        <div className='flex item-center gap-2'>

            <CheckSquare className='w-8 h-8 text-blue-500' />
            <h2 className='text-2xl font-bold text-gray-800'>Task Flow</h2>

        </div>

        <p className='taxt-sm task-gray-500'>Manege your Task</p>

       </header>
   
    );
};

export default AppHeaders;