import React, { useState } from 'react'
import "./CustomerList.css"
import CustomerItem from '../CustomerItem/CustomerItem'

const CustomerList = ({customer ,setCustomers}) => {
  
  //! delete customer
  const handleDelete = (item) => {
    setCustomers(customer.filter((customer)=> customer.id !== item.id ))
  }
  return (
    <>
    <ul className='customer-list'>
        {customer.map((customer) =>
            <CustomerItem customer = {customer} key={customer.id} handleDelete={handleDelete}/>
        )}
    </ul>
    </>
  )
}

export default CustomerList