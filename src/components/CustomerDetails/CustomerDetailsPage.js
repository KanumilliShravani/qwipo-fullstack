import { useEffect,useState} from "react"
import { useParams } from "react-router-dom"
import axios from "axios"

import './index.css'

const CustomerDetails = () => {
  const [customers,setCustomer] = useState([])
  const {id} = useParams()
  const [addresses,setAddress] = useState([])

   useEffect(() => {
        axios.get(`https://qwipo-backend-z7wh.onrender.com/api/customers/${id}`)
            .then(response => {
                setCustomer(response.data.data);
            })
            .catch(error => {
                console.error('There was an error fetching the customers!', error);
            });
    }, [id]); 

    useEffect(() => {
         axios.get(`https://qwipo-backend-z7wh.onrender.com/api/customers/${id}/addresses`)
            .then(response => {
                setAddress(response.data.data);
            })
            .catch(error => {
                console.error('There was an error fetching the customers!', error);
            });
    },[id])

    
    
    return(
      <div>
        <h1>Customer Details</h1>
        <ul className="list-container">
           { Object.keys(customers).map(each =>(
                <li key={each}>
                    <p>{customers[each]}</p>
                </li>
            )) }
        </ul>
        <ul className="list-container">
            { addresses ? addresses.map(each => 
                <li key={each.id}>
                <p>{each.address_details}</p>
                <p>{each.city} {each.state}</p>
                <p>{each.pin_code}</p>
                </li>
            ): <p>...Loading Data</p>}
        </ul>
      </div>
    )
}

export default CustomerDetails