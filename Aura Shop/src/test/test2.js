import React ,{useEffect , useRef} from "react";
import './test2.css'

const Test2 = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        // Optional: Add hover pause functionality
        const container = containerRef.current;
        
        const handleMouseEnter = () => {
            const slides = container.querySelectorAll('.slide');
            slides.forEach(slide => {
                slide.style.animationPlayState = 'paused';
            });
        };
        
        const handleMouseLeave = () => {
            const slides = container.querySelectorAll('.slide');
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

    return (
        <div className="container">
            <div className="slide"></div>
            <div className="slide"></div>
            <div className="slide"></div>
            <div className="slide"></div>
            <div className="slide"></div>
        </div>
    )
}

export default Test2