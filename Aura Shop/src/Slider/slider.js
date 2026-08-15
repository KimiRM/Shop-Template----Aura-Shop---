import React, { useState , useEffect} from "react";
import candle from '../pics/slider/candles.png'
import dream from '../pics/slider/dreamCatcher.png'
import bowl from '../pics/slider/bowl.png'
import necklace from '../pics/slider/necklace.png'
import './slider.css'
import Button from "../buttons/button";

const Carousel = () => {
    const pictures = [candle,dream,bowl,necklace];
    const cats = ['Sacred Flame & Light','Dream Weaving & Protection','Meditation & Minfulness Tools' ,'Crystal Essence & Body Adornments']
    const names = ['Chakra Balance 7-Wick Candle','The "Nocturne" Willow Dream Catcher','Himalayan Salt Meditation Bowl','Amethyst "Third Eye" Pendant Necklace']
    const [slideDirection, setSlideDirection] = useState('next');
    const [currentIdx , setIndex] = useState(0)

    const plusSlide = () => {
        setSlideDirection('next');
        if(currentIdx === pictures.length-1) setIndex(0)
        else setIndex(currentIdx+1)
    }

    const minusSlide = () => {
        setSlideDirection('prev');
        if(currentIdx === 0) setIndex(pictures.length -1)
        else setIndex(currentIdx-1)
    }

    useEffect(() => {
        const interval = setInterval(plusSlide, 5000);
        return () => clearInterval(interval);
    }, [currentIdx]); 

    
    return (
        <div className="Carousel-Container">
             {pictures.map((pic, index) => {
                let slideClass = 'Carousel-Slide';
                if (index === currentIdx) {
                    slideClass += ' active';
                } else if (index === currentIdx - 1 || (currentIdx === 0 && index === pictures.length - 1)) {
                    slideClass += slideDirection === 'next' ? ' slide-out' : ' slide-in';
                } else {
                    slideClass += ' slide-in';
                }
                return (
                    <div
                        key={index}
                        className={slideClass}
                        style={{ backgroundImage: `url(${pic})` }}
                    >
                        <div className='Slider-HeaderWrapper'>
                            <span className="Slider-Header">{cats[currentIdx]}</span>
                            <span className="Slider-SubHeader">{names[currentIdx]}</span>
                            <Button className='Slider-ShopNow' children={'Shop Now'}></Button>
                        </div>
                            
                    </div>
                );
            })}

            <Button className="Slider-prev" onClick={minusSlide}>&#10094;</Button>
            <Button className="Slider-next" onClick={plusSlide}>&#10095;</Button>
        </div>
    );
}

export default Carousel