import {BrowserRouter,Route,Routes} from 'react-router-dom'

import './App.css';

import CustomerListPage from './components/CustomerList/CustomerList';
import CustomerForm from './components/CustomerForm/CustomerForm';
import AddressForm from './components/AdressForm/address.form';
import CustomerDetails from './components/CustomerDetails/CustomerDetailsPage';

const App = () => {
  return(
   <BrowserRouter>
   <Routes>
    <Route path="/form" element={<CustomerForm/>}/>
    <Route path="/customers/:id" element={<CustomerDetails/>}/>
    <Route path='/customers' element={<CustomerListPage/>}/>
    <Route path='/form2' element={<AddressForm/>}/>
   </Routes>
   </BrowserRouter>
  )
}

export default App;
