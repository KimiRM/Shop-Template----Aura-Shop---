import React, { useEffect, useRef } from "react";
import './whyAura.css'
import quality from '../pics/whyaura/quality.png'
import fastdeliver from '../pics/whyaura/fastdeliver.png'
import userShield from '../pics/whyaura/userShield.png'

const WhyAura = () => {
    const containerRef = useRef(null);

        useEffect(() => {
            const container = containerRef.current;
            
            const handleMouseEnter = () => {
                const slides = container.querySelectorAll('.WhyAura-reason');
                slides.forEach(slide => {
                    slide.style.animationPlayState = 'paused';
                });
            };
            
            const handleMouseLeave = () => {
                const slides = container.querySelectorAll('.WhyAura-reason');
                slides.forEach(slide => {
                    slide.style.animationPlayState = 'running';
                });
            };
            
            if (container) {
                container.addEventListener('mouseenter', handleMouseEnter);
                container.addEventListener('mouseleave', handleMouseLeave);
            }
            
            return () => {
                if (container) {
                    container.removeEventListener('mouseenter', handleMouseEnter);
                    container.removeEventListener('mouseleave', handleMouseLeave);
                }
            };
        }, []);

    return(
        <div className="WhyAura-container">
            <span className="WhyAura-header">Trust Us Because</span>
            <div className="WhyAura-reasonsWrapper">
                
                <div className="WhyAura-reason">
                    <img id="WhyAura-quality" alt="hand pick" src={quality}></img>
                    <div className="WhyAura-reasonHeaderContainer">
                        <span className="WhyAura-reasonNumber">1. </span>
                        <span className="WhyAura-reasonHeader">Handpicked Quality</span>
                    </div>
                    <p>We test every product so you only get the best, never the clutter.</p>
                </div>

                <div className="WhyAura-reason">
                    <img id="WhyAura-motor" alt="fast delivery" src={fastdeliver}></img>
                    <div className="WhyAura-reasonHeaderContainer">
                        <span className="WhyAura-reasonNumber">2. </span>
                        <span className="WhyAura-reasonHeader">Lightning-Fast Delivery</span>
                    </div>
                    <p>Get it in 2 business days or less. Free shipping on every order.</p>
                </div>

                <div className="WhyAura-reason">
                    <img id="WhyAura-shield" alt="user shield" src={userShield}></img>
                    <div className="WhyAura-reasonHeaderContainer">
                        <span className="WhyAura-reasonNumber">3. </span>
                        <span className="WhyAura-reasonHeader">Risk-Free Guarantee</span>
                    </div>
                    <p>Not in love? Return it within 30 days—no questions asked, no restocking fees.</p>
                </div>

            </div>
        </div>
    )
}

export default WhyAura