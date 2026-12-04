import { Outlet } from 'react-router';
import Footer from '../pages/shared/footer/Footer';
import Header from '../components/Layout/Header';


const RootLayout = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 bg-gray-100"><Outlet></Outlet></main>
            <Footer />
        </div>
    );
};

export default RootLayout;