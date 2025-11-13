import "./CustomerForm.css"
import React, { useState } from 'react'

const CustomerForm = ({addNewCustomer}) => {
  const [customerName,setCustomerName] = useState("");
  let bosmu=true

  const handleSubmit = (event) =>{
    event.preventDefault();

    const newCustomer = {
      id: Math.random(),
      customerName

    }
    if(customerName == "")
    {
      alert("Boş Veri Girilemez")
    }
    else{
      addNewCustomer(newCustomer)
      setCustomerName("")

    }




  }
  return (
    <form className='customer-form' onSubmit={handleSubmit}>
        <input type="text" className='customer-input'  placeholder='Add a new Customer' onChange={(e) => setCustomerName(e.target.value)} value={customerName} />

        <button className="add-button">
            <i className='bi bi-plus-lg'></i>
        </button>
    </form>
  )
}

export default CustomerForm