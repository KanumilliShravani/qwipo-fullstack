import './index.css'

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';


function CustomerListPage() {
    const [customers, setCustomers] = useState([]);
    const [searchInput,setSearchInput] = useState('')
    const [filteredData , setFilteredData] = useState([])
    

    useEffect(() => {
        axios('https://qwipo-backend-1-pgnd.onrender.com/api/customers',{search: searchInput})
            .then(response => {
                setCustomers(response.data.data)
                setFilteredData(response.data.data)
                console.log(response.data.data)
            })
            .catch(error => {
                console.error('There was an error fetching the customers!', error);
            });
    }, [searchInput]); 
   
   
    useEffect(() => {
     const results = customers.filter(each => each.first_name.toLowerCase().includes(searchInput.toLowerCase()))
     setFilteredData(results)
    },[customers,searchInput])
  

    return (
        <div>
            <h1>Customer List</h1>
            <input type="search" value={searchInput} onChange={(e) => setSearchInput(e.target.value) } />
            <ul className='list-container'>
                 { !customers? <p>...Loading</p>
                : filteredData.length>0 && filteredData.map(customer => (
                    <Link className='nav-link' to={`/customers/${customer.id}`}><li key={customer.id}>
                       {customer.id}  {customer.first_name} {customer.last_name}
                    </li></Link>)) }
            </ul>
        </div>
    );
}

export default CustomerListPage;