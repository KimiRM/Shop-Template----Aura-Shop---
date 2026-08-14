import React from "react";
import Carousel from "../Slider/slider";
import Sales from "../sales/sales";
import './Home.css'

const Home = () => {
    return (
        <div className="Home">
            <Carousel />
            <Sales />
        </div>
    );
};

export default Home