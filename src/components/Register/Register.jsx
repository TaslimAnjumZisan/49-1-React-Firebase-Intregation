// import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../../Context/AuthContext/AuthContext';
// import { auth } from '../../Firebase/Firebase.init';
// import { AuthContext } from '../../main';


const Register = () => {
    const {createUser} =use(AuthContext);
    
//-------------------------------------In broder way we have to do this--------------------------------------------------
    const handeRegister = (event) =>{
        event.preventDefault();
        const email= event.target.email.value;
        const password = event.target.password.value;

        console.log(email,password);

        createUser(email,password)
        .then(result =>{
            console.log(result.user);
            event.target.reset();

        })
        .catch(error =>{
            console.log(error);
        })


    }

    //--------------------------------------------we learn in strait way to register---------------------------------------------
    //  const handeRegister = (event) => {
    //         event.preventDefault();
    //         const email = event.target.email.value;
    //         const password = event.target.password.value;
    //         console.log(email, password);


    //         createUserWithEmailAndPassword(auth, email, password)
    //             .then(result => {
    //                 const user = result.user;
    //                 console.log(result,user);      
    //         })
    //         .then(error => {
    //             console.error('error', error);
    //         })  
    //     }



    return (

       
        

                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mx-auto">
                    <div className="card-body">
                        <h1 className="text-3xl font-bold">Register now!</h1>

                        <form onSubmit={handeRegister} >
                            <fieldset className="fieldset">
                                {/* name field */}
                            <label className="label">Name</label>
                            <input name='name' type="text" className="input" placeholder="Your name" />
                                {/* email field */}
                            <label className="label">Email</label>
                            <input name='email' type="email" className="input" placeholder="Email" />
                                {/* password field */}

                            <label  className="label">Password</label>
                            <input name='password' type="password" className="input" placeholder="Password" />
                            <div><a className="link link-hover">Forgot password?</a></div>

                            <button className="btn btn-neutral mt-4">Register</button>
                        </fieldset>
                        </form>
                        <p>Already have an account? please  <Link to="/login" className="text-blue-300 hover:text-blue-700">Login </Link></p>
                    </div>
                </div>
            
    )
};

export default Register;