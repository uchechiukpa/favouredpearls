'use client'

import React, {useEffect, useState} from 'react'

interface Category {
    id: number;
    category: string;
}

const ExpenseForm = () => {

    const [categories, setCategories] = useState([]);

    const [data, setData] = useState({
        date: '',
        category_id: '',
        expense_title: '',
        description: '',
        amount: 0
    });

    useEffect(() => {
        // Function to fetch data from the API
        const fetchData = async () => {
          try {
            const response = await fetch('http://localhost:8080/category');
            if (response.ok) {
              const data = await response.json();
              console.log({data})
              setCategories(data); // Set the fetched categories to state
            } else {
              console.error('Failed to fetch categories');
            }
          } catch (error) {
            console.error('Error:', error);
          }
        };
    
        // Call fetchData function when the component mounts
        fetchData();
    
        // Cleanup function (optional)
        return () => {
          // Cleanup logic, if any
        };
      }, []);




      const handleSubmit = async (e:any) => {
        e.preventDefault();
        
        try {
            console.log(JSON.stringify(data))
          const response = await fetch('http://localhost:8080/expense', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(data )
          });
    
          if (response.ok) {
            console.log(response)
            // Handle successful response, e.g., show a success message
            console.log('expense added successfully');
          } else {
            console.log(response)
            // Handle error response
            console.error('Failed to add expense');
          }
        } catch (error) {
          // Handle fetch error
          console.error('Error:', error);
        }
      };
  return (
    <div>

        <h3>Expense Form</h3>
        <p>All expenses should be raised from here</p>

        <div>

        </div>
        <form className='flex flex-col max-w-lg w-auto' onSubmit={handleSubmit}>
            <label className="block">
            <span className="block text-sm font-medium text-slate-700">Date</span>
            <input type="date" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
                 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
            value={data.date}
            onChange={(e) => setData({...data, date: e.target.value})}
                 
            />
                
            </label>
            <label>Category</label>
            <select name='category' id='category' className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
                 focus:outline-none"
            value = {data.category_id} 
            onChange={(e) => setData({...data, category_id: e.target.value})}
            >
                {
                    categories.map((category: Category)=> (
                        <option key={category.id} value={category.id}>{category.category}</option>
                    ))
                }
            </select>
            <label className="block">
            <span className="block text-sm font-medium text-slate-700">Expense title</span>
            <input type="text" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
                 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
            value = {data.expense_title} 
            onChange={(e) => setData({...data, expense_title: e.target.value })}     
            />
            
            </label>

            <label className="block">
            <span className="block text-sm font-medium text-slate-700">Description</span>
            <textarea className="mt-1 block w-full px-3 py-2 min-h-28 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
                 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                 
            value = {data.description} 
            onChange={(e) => setData({...data, description: e.target.value })}    
            />
                
            </label>

            <label className="block">
            <span className="block text-sm font-medium text-slate-700">Amount</span>
            <input type="number" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
                 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                 

            onChange={(e) => setData({...data, amount: +e.target.value })}
            />
                
            </label>
            <button className='rounded mt-10 px-3 py-2 bg-purple-500 text-fuchsia-100'>Submit</button>
        </form>

    </div>
  )
}

export default ExpenseForm