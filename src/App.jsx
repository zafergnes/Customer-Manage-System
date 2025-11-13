import { useState } from 'react';
import './App.css'
import CustomerForm from './components/CustomerForm/CustomerForm'
import CustomerList from './components/CustomerList/CustomerList'

function App() {
  const [customers , setCustomers] = useState([]);

  const addNewCustomer = (newCustomer) => {
    //state güncelleme ve veri güncellendikçe arraya basma eski hali silinmeden
    // setCustomers([...customers,newCustomer])
    //modern kullanım teknikleri prevState
    setCustomers((prevState) => [newCustomer ,...prevState])
  }
  return (
    <>
    <div className='App'>
      <h1>Customer Manage System </h1>
      <CustomerForm addNewCustomer={addNewCustomer}/>
      {customers.length === 0 && "There are no customers..."}
      <CustomerList customer={customers} setCustomers={setCustomers}/>

    </div>
    </>
  )
}

export default App
