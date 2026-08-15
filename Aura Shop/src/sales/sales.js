import React, {useEffect, useRef, useState } from "react";
import './sales.css'
import SalesProductTab from "../SalesProductTab/SalesProductTab";
import productsData from '../products.json';

const Sales = () => {

    const [p1,setP1] = useState({});
    const [p2,setP2] = useState({});
    const [p3,setP3] = useState({});
    const [slideState, setSlideState] = useState({
        p1: 'entering', // 'entering', 'active', 'exiting'
        p2: 'entering',
        p3: 'entering'
    });

    const findDiscountProducts = () => {
        return productsData.products.filter(product => {
            return product.discount !== null
         }
        )
    }
    const discounts = findDiscountProducts();
    
    const handleProduct = () => {
        const idx = Math.floor(Math.random()*discounts.length);
        return {
            price: discounts[idx].price,
            name: discounts[idx].name,
            id: discounts[idx].id,
            discount: discounts[idx].discount.amount
        };
    }

    const intervalRefs = useRef([]);

    const updateProduct = (setter, key) => {
        // Start exit animation
        setSlideState(prev => ({
            ...prev,
            [key]: 'exiting'
        }));

        // After exit animation completes, update product and start enter animation
        setTimeout(() => {
            setter(handleProduct());
            setSlideState(prev => ({
                ...prev,
                [key]: 'entering'
            }));

            // After enter animation completes, set to active
            setTimeout(() => {
                setSlideState(prev => ({
                    ...prev,
                    [key]: 'active'
                }));
            }, 800); // Match this with your CSS animation duration
        }, 800); // Match this with your CSS animation duration
    }

    useEffect(() => {
        setP1(handleProduct());
        setP2(handleProduct());
        setP3(handleProduct());

        setTimeout(() => {
            setSlideState({
                p1: 'active',
                p2: 'active',
                p3: 'active'
            });
        }, 800);
    }, []);

    useEffect( () => {
        const interval1 = setInterval(() => updateProduct(setP1, 'p1'), 5000);
        const interval2 = setInterval(() => updateProduct(setP2, 'p2'), 5000);
        const interval3 = setInterval(() => updateProduct(setP3, 'p3'), 5000);

        intervalRefs.current = [interval1, interval2, interval3];

        return () => {
            intervalRefs.current.forEach(interval => clearInterval(interval));
        };
    },[]);

    

    return (
        <div className="Sales">

            <div className="Sales-heading">
                <div className="starburst-wrapper">
                    <div className="starburst spinning"></div>
                        <span className="Sales-header">Sales</span>
                        <span className="Sales-Percent">%</span>
                    
                </div>
            </div>

            <div className="Sales-ProductsWrapper" id="Sales-ProductsWrapper1">
                <div className={`product-slide-up ${slideState.p1}`}>
                    <SalesProductTab productPrice={p1.price} productName={p1.name} productDiscount={p1.discount} productId={p1.id}/> 
                </div>

            </div>
            <div className="Sales-ProductsWrapper" id="Sales-ProductsWrapper2">
                <div className={`product-slide-down ${slideState.p2}`}>
                    <SalesProductTab productPrice={p2.price} productName={p2.name} productDiscount={p2.discount} productId={p2.id}/> 
                </div>
            </div>
            <div className="Sales-ProductsWrapper" id="Sales-ProductsWrapper3">
                <div className={`product-slide-up ${slideState.p3}`}>
                    <SalesProductTab productPrice={p3.price} productName={p3.name} productDiscount={p3.discount} productId={p3.id}/> 
                </div>
            </div>
        </div>
    );
}

export default Sales