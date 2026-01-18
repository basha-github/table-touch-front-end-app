import { useState } from 'react';
import '../css/login.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import React from 'react';


const UserId = React.createContext('0');

export default function Login() {

    const [username,setUsername] = useState('');
    const [password,setPassword] = useState('');
    const [message,setMessage] = useState('');

    const homePage = useNavigate();
    
    const checkValidUser = (e:FormDataEvent)=>{
        e.preventDefault();
        
        axios.get("http://localhost:8080/table/touch/users/check?name="+username+"&password="+password)
        .then(
            (res)=>{
                console.log(res.data);
                console.log("res.data.res--->"+res.data.res);
                console.log("res.data.id---->"+res.data.id);
                if(res.data.res===true){
                   
                    localStorage.setItem("id",res.data.id);
                    let localId = res.data.id;
                     axios.get("http://localhost:8080/table/touch/user/active/image/get/id?userId="+localId)
                            .then(
                                (res)=>{
                                    console.log("image details...."+res.data);
                                        localStorage.setItem("imgUrl",res.data);
                                         homePage("/home");
                                }
                            );
                }
                else{
                    setMessage("Credentials are not Good!!!!!!");
                }
                
            }
        );

        
    }

    const getUserName = (e:any)=>{
        setUsername(e.target.value);
    }

    const getPassword = (e:any)=>{
        setPassword(e.target.value);
    }

  return (
    <div>

	<div className="container h-100">
		<div className="d-flex justify-content-center h-100">
			<div className="user_card">
				<div className="d-flex justify-content-center">
					<div className="brand_logo_container">
						<img src="https://cdn.freebiesupply.com/logos/large/2x/pinterest-circle-logo-png-transparent.png" 
                        className="brand_logo" alt="Logo" />
					</div>
				</div>
               
				<div className="d-flex justify-content-center form_container">
					<form>
                         <div className='playschool'>
                    {message}
                </div>
						<div className="input-group mb-3">
							
							<input
                            onChange={getUserName}
                            type="text" name="" className="form-control input_user"
                             placeholder="username" />
						</div>
						<div className="input-group mb-2">
							
							<input
                            onChange={getPassword}
                            type="password" name="" className="form-control input_pass" 
                             placeholder="password" />
						</div>
						
						<div className="d-flex justify-content-center mt-3 login_container">
				 	<button
                    onClick={(e:any)=>checkValidUser(e)}
                    type="button" name="button" className="btn login_btn">Login</button>
				   </div>
					</form>
				</div>
		
				
			</div>
		</div>
	</div>




    </div>
  )
}
