import React, { useState , useEffect} from "react";
import candle from '../pics/slider/candles.png'
import dream from '../pics/slider/dream catcher.png'
import bowl from '../pics/slider/bowl.png'
import necklace from '../pics/slider/necklace.png'
import './slider.css'
import Button from "../buttons/button";

const Carousel = () => {
    const pictures = [candle,dream,bowl,necklace];

    const [currentIdx , setIndex] = useState(0)

    const plusSlide = () => {
        if(currentIdx === pictures.length-1) setIndex(0)
        else setIndex(currentIdx+1)
    }

    const minusSlide = () => {
        if(currentIdx === 0) setIndex(pictures.length -1)
        else setIndex(currentIdx-1)
    }

    useEffect(() => {
        const interval = setInterval(plusSlide, 3000);
        return () => clearInterval(interval);
    }, [currentIdx]); 

    return (
        <div className="Carousel-Container">
            <div className="Carousel-Slide">
                <img src={pictures[currentIdx]} alt="candle"
                onError={(e) => {
                    console.error('Failed to load image:', pictures[currentIdx]);
                    e.target.src = 'https://via.placeholder.com/800x400/FF0000/FFFFFF?text=Image+Not+Found';
                    e.target.alt = 'Image failed to load';
                }}></img>
            </div>

            <Button className="Slider-prev" onClick={minusSlide}>&#10094;</Button>
            <Button className="Slider-next" onClick={plusSlide}>&#10095;</Button>
        </div>
    );
}

export default Carousel