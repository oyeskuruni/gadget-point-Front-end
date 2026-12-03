import { NavLink } from 'react-router';

const Navbar = () => {

    const navItems = <>
        <li className="shrink-0"><NavLink to='/' className="whitespace-nowrap">Home</NavLink></li>
        <li className="shrink-0"><NavLink to='/admin/add-product' className="whitespace-nowrap">Product Form</NavLink></li>
        <li className="shrink-0"><NavLink to='/admin/products' className="whitespace-nowrap">Admin Product List</NavLink></li>
        <li className="shrink-0"><NavLink to='/products' className="whitespace-nowrap">Product Page</NavLink></li>
        <li className="shrink-0"><NavLink to='/cart-page' className="whitespace-nowrap">Cart Page</NavLink></li>
        <li className="shrink-0"><NavLink to='/checkout' className="whitespace-nowrap">Checkout</NavLink></li>
        <li className="shrink-0"><NavLink to='/order-history' className="whitespace-nowrap">Order History</NavLink></li>
        <li className="shrink-0"><NavLink to='/order-tracking' className="whitespace-nowrap">Order Tracking</NavLink></li>
    </>

    return (
        <div className="navbar max-w-[1440px] mx-auto px-4 py-3">
            <div className="navbar-center w-full justify-start overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                <ul className="menu menu-horizontal flex-nowrap justify-start px-1 gap-1">
                    {navItems}
                </ul>
            </div>
        </div>
    );
};

export default Navbar;