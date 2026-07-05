import React, { use } from 'react';
import { AuthContext } from '../../Context/AuthContext/AuthContext';

const Home = () => {


    const authInfo = use(AuthContext);
    console.log(authInfo);
    return (
        <div>
            <h3>
                This is Home Page
            </h3>
            
    
        </div>
    );
};

export default Home;