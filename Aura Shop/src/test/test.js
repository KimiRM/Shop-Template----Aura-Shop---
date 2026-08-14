import React, { useEffect, useRef, useState } from "react";
import './test.css'

const Test = () => {
    const textArray = ['This is Test','Hello again','Welcome back']
    const [idx , setIdx] = useState(0);
    const [isvisible , setIsVisible] = useState(true)
    const [slideState , setSlideState] = useState('entering');
    const intervalRef = useRef(null);
    const timeoutRef = useRef(null);

    const getNextIdx = () => {
        setIdx(prev => (prev + 1) % textArray.length)
    }

    const updateState = () => {
        setSlideState('leaving');
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        
        timeoutRef.current = setTimeout(()=> {
            setIsVisible(false);
            getNextIdx()

            setTimeout(() => {
                setIsVisible(true);
                setSlideState('entering');

                timeoutRef.current = setTimeout(() => {
                    setSlideState('active');
                }, 500);

            }, 500);
        },500)
    }

    useEffect(
        () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
            intervalRef.current = setInterval(updateState, 3000);

            return () => {
                if(intervalRef.current) clearInterval(intervalRef.current)
            }
        },[]);

    return (
        <div className="container">
            <div className={`product ${slideState}`} style={{
                display: isvisible ? 'flex' : 'none',
                opacity: isvisible ? 1 : 0
            }}>
                <span>{textArray[idx]}</span>
            </div>
        </div>
    );
}

export default Test