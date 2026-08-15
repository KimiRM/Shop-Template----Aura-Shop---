import React, { useEffect, useRef, useState } from "react";
import './test.css'

const Test = () => {
    const textArray = ['This is Test','Hello again','Welcome back']
    const [idx , setIdx] = useState(0);
    const [slideState , setSlideState] = useState('entering');
    const intervalRef = useRef(null);
    const getNextIdx = () => {
        setIdx(prev => (prev + 1) % textArray.length)
    }

    const updateState = () => {
        setSlideState('leaving');
        
        setTimeout(()=> {
            getNextIdx()

            setTimeout(() => {
                setSlideState('entering');

                setTimeout(() => {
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
            <div className={`product ${slideState}`}>
                <span>{textArray[idx]}</span>
            </div>
        </div>
    );
}

export default Test