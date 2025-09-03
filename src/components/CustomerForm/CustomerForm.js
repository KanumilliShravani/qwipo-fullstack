import { useState } from 'react'
import axios from 'axios'

import './index.css'

const CustomerForm = ()  => {
    const [firstName,setFirstName] = useState('')
    const [lastName,setLastName] = useState('')
    const [phoneNumber,setPhoneNum] = useState('')
    const [errorMsg,setErrorMsg] = useState('')
   

    const onSubmitForm = async(e) => {
        e.preventDefault()
       const api = 'https://qwipo-backend-z7wh.onrender.com/api/customers'
       const formData  =  {firstName,lastName,phoneNumber}
       let msg
      try {
        if (!firstName && !lastName && !phoneNumber){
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

    const onEditForm = () => {
        setFirstName('')
        setLastName('')
        setPhoneNum('')
    }

    return(
        <div className='Customer-form-container'>
            <h1 className='Customer-form-heading'>Customer Form</h1>
            <form className='form-container' onSubmit={onSubmitForm} >
                <div className='input-container'>
                    <label htmlFor='firstName'>First Name</label>
                    <input className='input-box' id="firstName" type="text" value={firstName} onChange={e => setFirstName(e.target.value)}/>
                </div>
                <div  className='input-container'>
                    <label htmlFor='lastName'>Last Name</label>
                    <input className='input-box' id="lastName" type="text" value={lastName} onChange={e => setLastName(e.target.value)} />
               </div> 
               <div  className='input-container'>
                <label htmlFor='phone'>Phone Number</label>
                <input className='input-box' id="phone" type="text" value={phoneNumber} onChange={e=>setPhoneNum(e.target.value)}  />
               </div>
                
               <div className='submit-edit-btn'>
               <button type="submit" className='submit-btn'>Submit</button>
               <button type="button" className='submit-btn' onClick={onEditForm}>Edit</button>
              </div>
               <p className='error-msg'>{errorMsg}</p>
            </form>
        </div>
    )
}

export default CustomerForm