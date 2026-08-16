import React from "react";
import Carousel from "../Slider/slider";
import Sales from "../sales/sales";
import './Home.css'
import Categories from "../category/category";
import Title from "../Title/title";
import WhyAura from "../whyAura/whyAura";

const Home = () => {
    return (
        <div className="Home">
            <Carousel />
            <div className="Home-component">
                <Title Title={'Products on Sales'}></Title>
                <Sales />
            </div>
            <div className="Home-component">
                <Title Title={'Product Categories'}></Title>
                <Categories />
            </div>

            <div className="Home-component">
                <Title Title={'Why Aura'}></Title>
                <WhyAura></WhyAura>
            </div>
            
        </div>
    );
};

export default Home