import AllProductsSection from "../../components/AllProductsSection/AllProductsSection";


import ShopByCategory from "../../components/ShopByCategory/ShopByCategory";


const Home = () => {
    return (
        <div className="w-full bg-gradient-to-b from-slate-50 to-white">
            <div className="">

            </div>
            <div className="">
                <ShopByCategory />
                <AllProductsSection />
            </div>
        </div>
    );
};

export default Home;


