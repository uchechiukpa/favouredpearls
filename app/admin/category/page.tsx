// import React from 'react'

// const Category = () => {
//   return (
//     <div>

//         <h3>Category Form</h3>
//         <p>Add All Categories here</p>

//         <form className='flex flex-col max-w-lg w-auto'>
//             <label>Category</label>
//             <span className="block text-sm font-medium text-slate-700">Expense title</span>
//             <input type="text" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
//                  focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500" />




//             <button className='rounded mt-10 px-3 py-2 bg-purple-500 text-fuchsia-100'>Submit</button>
//         </form>

//     </div>
//   )
// }

// export default Category
'use client';

import React, { useState } from 'react';

const Category = () => {
  const [category, setCategory] = useState('');

  const handleSubmit = async (e:any) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:8080/category', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ category })
      });

      if (response.ok) {
        // Handle successful response, e.g., show a success message
        console.log('Category added successfully');
      } else {
        // Handle error response
        console.error('Failed to add category');
      }
    } catch (error) {
      // Handle fetch error
      console.error('Error:', error);
    }
  };

  const handleChange = (e: any) => {
    setCategory(e.target.value);
  };

  return (
    <div>
      <h3>Category Form</h3>
      <p>Add All Categories here</p>
      <form className='flex flex-col max-w-lg w-auto' onSubmit={handleSubmit}>
        <label>Category</label>
        <span className="block text-sm font-medium text-slate-700">Expense title</span>
        <input
          type="text"
          className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
          value={category}
          onChange={handleChange}
        />
        <button type="submit" className='rounded mt-10 px-3 py-2 bg-purple-500 text-fuchsia-100'>Submit</button>
      </form>
    </div>
  );
};

export default Category;
