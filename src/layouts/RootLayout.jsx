import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../pages/shared/Navbar/Navbar';
import Footer from '../pages/shared/footer/Footer';
import SiteNavbar from '../components/CategoryMenu/SiteNavbar';


const RootLayout = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <SiteNavbar />
            <Navbar />
            <main className="flex-1 bg-gray-100"><Outlet></Outlet></main>
            <Footer />
        </div>
    );
};

export default RootLayout;