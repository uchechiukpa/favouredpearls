'use client'
import React, { useEffect, useState } from "react";

interface Category {
  id: number;
  category: string;
}

interface Expense {
  id: number;
  amount: number;
  description: string;
  expense_title: string;
  approved: boolean;
  declined: boolean;
  category: Category;
  category_id: number;
}

const Dashboard = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const [totalExpense, setTotalExpense] = useState(0);
  useEffect(() => {
    // Function to fetch data from the API
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:8080/expense");
        if (response.ok) {
          const data = await response.json();

          setExpenses(data); // Set the fetched categories to state
        } else {
          console.error("Failed to fetch categories");
        }
      } catch (error) {
        console.error("Error:", error);
      }
    };

    // Call fetchData function when the component mounts
    fetchData();

    // Cleanup function (optional)
    return () => {
      // Cleanup logic, if any
    };
  }, []);


  useEffect(() => {
    // Function to fetch data from the API
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:8080/expense/total");
        if (response.ok) {
          const data = await response.json();

          setTotalExpense(data); // Set the fetched categories to state
        } else {
          console.error("Failed to fetch total expenses");
        }
      } catch (error) {
        console.error("Error:", error);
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
    <div>

      <h2>Total Expenses</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-4">
      <div className="bg-gray-200 p-4 text-center">
        <p>Total Expenses</p>

        <p>&#8358; {totalExpense}</p>


        
      </div>
      <div className="bg-gray-200 p-4 text-center">Column 2</div>
      <div className="bg-gray-200 p-4 text-center">Column 3</div>

    </div>
      <div className="flex flex-col overflow-x-auto">
        <div className="sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 sm:px-6 lg:px-8">
            <div className="overflow-x-auto">
              <table className="min-w-full text-center text-sm font-light text-surface dark:text-white">
                <thead className="border-b border-neutral-200 font-medium dark:border-white/10">
                  <tr>
                    <th scope="col" className="px-6 py-4">
                      id
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Expense Title
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Category
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Amount
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.map((expense: Expense) => (
                    <tr
                      key={expense.id}
                      className="border-b border-neutral-200 dark:border-white/10"
                    >
                      <td className="whitespace-nowrap px-6 py-4 font-medium">
                        {expense.id}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        {expense.expense_title}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        {expense.category.category}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-red-500">
                        -{expense.amount}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        {expense.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
