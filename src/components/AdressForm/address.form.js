import {useState} from 'react'
import axios  from 'axios'

import './index.css' 

const AddressForm = () => {
    const [addressDetails,setAddressDetails] = useState('')
    const [customerId,setCustomerId] = useState('')
    const [city,setCity] = useState('')
    const [state,setState] = useState('')
    const [pinCode,setPinCode] = useState('')
    const [errorMsg,setErrorMsg] = useState('')

    const onSubmitForm = async(e) => {
        e.preventDefault()
          const api = `https://qwipo-backend-z7wh.onrender.com/api/customers/${customerId}/addresses`
          
       const formData  =  {customerId,addressDetails,city,state,pinCode}
       let msg
      try {
        if ( !customerId & !addressDetails & !city & !state & !pinCode){
           msg = "Please fill the form before submitting"
            setErrorMsg(msg)
        }else{
             
             const response = await axios.post(api,formData)
        console.log('Form submitted ',response.data)
        }
      } catch(error){
       console.log("Error message:",error)
      }
    }

    const onEditAddressForm = () => {
        setAddressDetails('')
        setCity('')
        setState('')
        setPinCode('')
        setCustomerId('')
    }
     
    return (
      <div className='address-form-container'>
      <h1 className='address-form-heading'>Address Form</h1>
      <form className='form-container' onSubmit={onSubmitForm}>
        <div className='input-container'>
            <label>Customer Id</label>
            <input className='input-box' value={customerId} onChange={e => setCustomerId(e.target.value)}  />
        </div>
        <div className='input-container'>
            <label>Address Details</label>
            <input className='input-box' value={addressDetails} onChange={(e) => setAddressDetails(e.target.value)}  type="text" />
        </div>
         <div className='input-container'>
            <label>City</label>
            <input className='input-box' value={city} onChange={(e) => setCity(e.target.value)} type="text" />
        </div>
        <div className='input-container'>
            <label>State</label>
            <input className='input-box' type="text" value={state} onChange={(e) => setState(e.target.value)} />
        </div>
        <div className='input-container'>
            <label>Pin Code</label>
            <input className='input-box' type="text" value={pinCode} onChange={(e) => setPinCode(e.target.value)} />
        </div>
        <div className='submit-edit-btn'>
            <button className='submit-btn' type='submit'>Submit</button>
            <button type="button" className='submit-btn' onClick={onEditAddressForm} >Edit</button>
        </div>
        <p className='error-msg'>{errorMsg}</p>
      </form>
      </div>
    )
}

export default AddressForm