
import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
    const userId = sessionStorage.getItem("userid");

    return userId ? children : <Navigate to="/" />;
};

export default PrivateRoute;
