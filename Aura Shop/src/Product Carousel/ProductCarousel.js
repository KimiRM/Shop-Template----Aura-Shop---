import React from "react";
import './ProductCarousel.css';
import Button from "../buttons/button";

const ProductCarousel = ({productPrice,productName,productDiscount}) => {
    return(
        <div className="ProductCarouse-container">
            <img alt="thumbnail"></img>
            <span className="ProductCarousel-Name">{productName}</span>
            <div className="ProductCarousel-Price">
                <span className='Price-before'>{productPrice}</span>
                <span className="Price-after">{productPrice * (100-productDiscount) / 100}</span>
            </div>
            
            <Button className={'ProductCarousel-AddToCart'} children={'Add to Cart'}></Button>
        </div>

    );
}

export default ProductCarousel