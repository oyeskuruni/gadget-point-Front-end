import { Outlet } from 'react-router';
import Footer from '../pages/shared/footer/Footer';
import Header from '../components/Layout/Header';
import ScrollToTop from '../components/ScrollToTop';


const RootLayout = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <ScrollToTop />
            <Header />
            <main className="flex-1 bg-white"><Outlet></Outlet></main>
            <Footer />
        </div>
    );
};

export default RootLayout;