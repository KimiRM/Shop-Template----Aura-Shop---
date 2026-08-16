import React from "react";
import './SalesProductTab.css';
import Button from "../buttons/button";

const SalesProductTab = ({productPrice,productName,productDiscount,productId}) => {
    let ImageSrc;
    try{    
        ImageSrc = require(`../pics/products/${productId}.png`);
    }catch(e){
        console.log(e);
    }
    return(
        <div className="ProductCarousel-container">
            <img className="ProductCarousel-img" alt="thumbnail" src={ImageSrc}></img>
            <div className="ProductCarousel-info">
                <span className="ProductCarousel-Name">{productName}</span>
                <div className="ProductCarousel-Price">
                    <span className='Price-before'>{productPrice} $</span>
                    <span className="Price-after">{productPrice * (100-productDiscount) / 100} $</span>
                </div>
                <Button className={'ProductCarousel-AddToCart'} children={'Add to Cart'}></Button>
            </div>
            
        </div>

    );
}

export default SalesProductTab