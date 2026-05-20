import React, {useState} from 'react';
import "./formvalidation.css"

export default function formvalidation() {
           const [formData,setformData]= useState({
                    username:"",
                    email:"",
                    number:"",
                    password:"",
                    confirmpassword:"",
                    address:"",
                    city:"",
                    state:"",
                    country:"",
                    zipcode:"",
                    terms:false,
    });
       const [error , setError] = useState ("");
              const handlechange = (e) => {
                const {name,value,type,checked}=e.target;
                setformData ({
                    ...formData,
                    [name]: type==="checkbox"?checked:value,
                });
              };
    
        
           const handlesubmit = (e) => {
            e.preventDefault();
        if (!formData.username || !formData.email || !formData.number || !formData.address || !formData.city || !formData.state || !formData.country || !formData.zipcode ){
                 setError("All fields are required ");
                 return;
        }
        if (!formData.password){
            setError(" Password should have minimum 6 char and max 13 with upper and lower cases");
            return;
        }
        if (!formData.confirmpassword){
            setError(" Password should match ");
            return;
        }
        if (!formData.terms){
            setError ("Accepr the check box ")
            return;
        }
    
         setError("")
         alert(" Final Application Submitted ")
         console.log(formData);
         

           };
  
  return (
    <div>
      
        <div className='head1'>
           <h1> Task 5 ----- FORM WITH VALIDATION </h1>
        </div>
        <h3> Application Form </h3>

     <div className='data1'>
        <form onSubmit={handlesubmit}>
            <label htmlFor=""> NAME :</label>
           <input 
            type="text"
            name='username'
            value={formData.username}
            onChange={handlechange}
            placeholder='Enter your name '
             />
             <br /> <br />
             <label htmlFor=""> E-Mail :</label>
            <input 
            type="email" 
            name='email'
            value={formData.email}
            onChange={handlechange}
            placeholder='Enter you email'

            />
            <br /><br />
            <label htmlFor=""> Phone Number :</label>
            <input
             type="number" 
             name='number'
             value={formData.number}
             onChange={handlechange}
             placeholder='Enter your number'

             />
             <br /><br />
             <label htmlFor=""> Password :</label>
             <input 
             type="password"
             name='password'
             value={formData.password}
             onChange={handlechange}
             placeholder='Enter your Password'
             />
             <br /><br />
             <label htmlFor="">Confirm Password:</label>
             <input 
             type="password"
             name='confirmpassword'
             value={formData.confirmpassword}
             onChange={handlechange}
             placeholder='Enter your Password'
             />
             <br /><br />
             <label htmlFor=""> Address  :</label>
             <input
              type="text"
              name='address'
              value={formData.address}
              onChange={handlechange}
              placeholder='Enter your address'
              />
              <br /><br />
              <label htmlFor=""> City  :</label>
              <input
               type="text"
               name='city'
               value={formData.city}
               onChange={handlechange}
               placeholder='Enter your city'

               />
               <br /><br />
               <label htmlFor=""> State  :</label>
               <input 
               type="state" 
               name='state'
               value={formData.state}
               onChange={handlechange}
               placeholder='Enter your state'
               />
               <br /><br />
               <label htmlFor=""> Country :</label>
               <input 
               type="country"
               name='country'
               value={formData.country}
               onChange={handlechange}
               placeholder='Enter your country'

                />
                <br /><br />
                <label htmlFor=""> Zip Code  :</label>
              <input 
              type="zipcode"
              name='zipcode'
              value={formData.zipcode}
              onChange={handlechange}
              placeholder='Enter your Zip Code'
               />
               <br /><br />
               
               <input
                className='check1'
                type="checkbox"
                name='terms'
                checked={formData.terms}
                onChange={handlechange}
                 />
                 <label htmlFor=""> I here by to declare that all the data i entered is correct </label>
                 {error &&  <h4 style={{color:"red"}}> {error}</h4>}<br />
        <button type='submit'>SUBMIT</button>

            
        </form>
     </div>
      




    </div>
  )
}
