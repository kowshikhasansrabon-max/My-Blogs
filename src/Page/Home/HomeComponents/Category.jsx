import React from 'react';

const Category = ({ categories,handlecategoryId }) => {
    return (
        <div className='flex flex-wrap gap-2'>
            {
                categories.map(Category =>
                    <div className='border border-gray-500 px-4 py-2 rounded-md'>
                       <p onClick={()=>handlecategoryId(Category.id)} className='cursor-pointer'>{Category.name}</p>
                    </div>
                )
            }
        </div>
    );
};

export default Category;