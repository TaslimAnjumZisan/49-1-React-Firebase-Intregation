import React, {  use } from 'react';
import { AuthContext } from '../../Context/AuthContext/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {
    const {user,loading}= use(AuthContext);

    const loacation = useLocation();
    console.log(loacation);


    if(loading){
        return <span className="loading loading-spinner text-info"></span>
    }
    if(user){
        return children;
    }
    return <Navigate state={loacation?.pathname} to="/login"></Navigate>
};

export default PrivateRoute;