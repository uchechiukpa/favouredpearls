'use client'

import React, {useEffect, useState} from 'react'
interface Category {
    id: number;
    category: string;
}

interface Expense {
    id: number,
    amount: number,
    description: string,
    expense_title: string,
    approved: boolean,
    declined: boolean,
    category: Category,
    category_id: number
}

const Approval = () => {

  const [expenses, setExpenses] = useState<Expense[]>([]);

  const approveExpense = async (id:number) => {
    // e.preventDefault();
    
    // try {


    console.log(id);


    let expense= expenses.find((expense:Expense) => expense.id === id);

    if(expense){
      expense.approved = true;
    }


    try {
      const response = await fetch(`http://localhost:8080/expense/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(expense)
      });

      if (response.ok) {
        console.log(response)
        // Handle successful response, e.g., show a success message
        console.log('expense added successfully');
      } else {
        // Handle error response
        console.error('Failed to add expense');
      }
    } catch (error) {
      // Handle fetch error
      console.error('Error:', error);
    }



  // }; 

  }



    useEffect(() => {
        // Function to fetch data from the API
        const fetchData = async () => {
          try {
            const response = await fetch('http://localhost:8080/expense/unapproved');
            if (response.ok) {
              const data = await response.json();
              
              setExpenses(data); // Set the fetched categories to state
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




  return (
<div className="flex flex-col overflow-x-auto">
  <div className="sm:-mx-6 lg:-mx-8">
    <div className="inline-block min-w-full py-2 sm:px-6 lg:px-8">
      <div className="overflow-x-auto">

<table className="min-w-full text-center text-sm font-light text-surface dark:text-white">
  <thead className="border-b border-neutral-200 font-medium dark:border-white/10">
    <tr>
      <th scope="col" className="px-6 py-4">id</th>
      <th scope="col" className="px-6 py-4">Expense Title</th>
      <th scope="col" className="px-6 py-4">Category</th>
      <th scope="col" className="px-6 py-4">Amount</th>
      <th scope="col" className="px-6 py-4">Description</th>
      <th scope="col" className="px-6 py-4">Aprrove</th>
      <th scope="col" className="px-6 py-4">Decline</th>
    </tr>
  </thead>
  <tbody>

    {
        expenses.map((expense: Expense) => (
      <tr key={expense.id} className = "border-b border-neutral-200 dark:border-white/10">
        <td className="whitespace-nowrap px-6 py-4 font-medium">{expense.id}</td>
            <td className="whitespace-nowrap px-6 py-4">{expense.expense_title}</td>
            <td className="whitespace-nowrap px-6 py-4">{expense.category.category}</td>
            <td className="whitespace-nowrap px-6 py-4">{expense.amount}</td>
            <td className="whitespace-nowrap px-6 py-4">{expense.description}</td>
            <td className="whitespace-nowrap px-6 py-4"><button className='border rounded-md bg-green-600 text-white px-4 py-2' onClick={() => approveExpense(expense.id)}>Approve</button></td>
            <td className="whitespace-nowrap px-6 py-4"><button className='border rounded-md bg-red-700 text-white px-4 py-2' >Decline</button></td>
      </tr>

        ))

    }




  </tbody>
</table>
</div>
    </div>
  </div>
</div>
  )
}

export default Approval