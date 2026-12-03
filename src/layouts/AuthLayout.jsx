import React from 'react';
import { Outlet } from 'react-router';

const AuthLayout = () => {
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div>
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default AuthLayout;