import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../../Firebase/Firebase.init';

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({children }) => {

    const [user , setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const createUser = (email, password) => {
        // logic to create user
        // For example, you might call a Firebase function here
        // firebase.auth().createUserWithEmailAndPassword(email, password)
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);

    }


    const singInUser = (email,password) =>{
        setLoading(true);

        return signInWithEmailAndPassword(auth,email,password)
    }

    const signInWithGoogle = () =>{

        setLoading(true);
        return signInWithPopup(auth,googleProvider);
    }


    const signOutUser = () =>{
        setLoading(true);

        return signOut(auth)
    }

    //useEffect(() =>{}, [])       -----------Basic structure of useEffect-----
    // useEffect(()=> {
    //     //step 1: set observer
    //     //step 2: set it in a variable
    //     //step 3: return and call the variable sothat you can clear the reference
        
    // },[] )

    useEffect(()=>{
        //set the observer in a variable
         const unsubscribe = onAuthStateChanged(auth, (currentUser)=>{
            console.log('current user in auth state change', currentUser);
            setUser(currentUser);
            setLoading(false);
         })

         //clear the observer on unmount
         return ()=>{
            unsubscribe();

         } 
    },[])


    //get current user info
    onAuthStateChanged(auth, (currentUser)=>{
        if(currentUser){
            console.log('inside Obserber: if',currentUser);
        }
        else{
            console.log('inside Obserber: else', currentUser);
        }

    })




    const authInfo ={
        // createUser: createUser
        user,
        loading,
        createUser,
        singInUser,
        signInWithGoogle,
        signOutUser,
    }

    // const userInfo={
    //     email: "taslimanjum@example.com"
    // }
    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;




