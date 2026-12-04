// src/pages/Home/Home.jsx
import HeroSlider from "../../components/Home/HeroSlider";
import TrustStrip from "../../components/Home/TrustStrip";
import CategoriesSection from "../../components/Home/CategoriesSection";
import HomeSections from "../../components/Home/HomeSections";
import AllProductsSection from './../../components/AllProductsSection/AllProductsSection';


export default function Home() {
    return (
        <>
            <HeroSlider />
            <TrustStrip />
            <CategoriesSection />
            <HomeSections />
            <AllProductsSection />
        </>
    );
}