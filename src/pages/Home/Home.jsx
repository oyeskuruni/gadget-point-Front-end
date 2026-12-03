import AllProductsSection from "../../components/AllProductsSection/AllProductsSection";
// import Hero from "../../../components/buttons/home/Hero";

import ShopByCategory from "../../components/ShopByCategory/ShopByCategory";


const Home = () => {
    return (
        <div className="w-full bg-gradient-to-b from-slate-50 to-white">
            <div className="">
                {/* <Hero /> */}
            </div>
            <div className="">
                <ShopByCategory />
                <AllProductsSection />
            </div>
        </div>
    );
};

export default Home;


