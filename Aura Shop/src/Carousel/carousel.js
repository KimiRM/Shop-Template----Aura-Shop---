import React, { useRef , useEffect } from "react";
import './carousel.css';
import productsData from '../products.json';
import Button from '../buttons/button'



const Carousel = ({categoryName}) => {
    const containerRef = useRef(null);

    const getProducts = () => {
        return productsData.products.filter(
            product => {
               return product.category === categoryName
            }
        )
    }

    const createProductSlides = ({name,price,id,index, totalProducts}) => {
        let imageSrc;
        try {
            imageSrc = require(`../pics/products/${id}.png`);
        } catch (e) {
            console.log(e)
        }
        const delay = (index * 2);

        return (
            <div key={id} className="Carsoul-ProductContainer" style={{
                    animationDelay: `${delay}s`,
                    animationPlayState: 'running'
                }}> 
                <img className="Carousel-ProductImg" alt="ProductImg" src={imageSrc}></img>
                <div className="Carousel-Info">
                    <span className="Carsoul-ProductName">{name}</span>
                    <Button className='Carousle-View' children={'View'}></Button>
                </div>

            </div>
        )
    }

    useEffect(() => {
        const container = containerRef.current;
        
        const handleMouseEnter = () => {
            const slides = container.querySelectorAll('.Carsoul-ProductContainer');
            slides.forEach(slide => {
                slide.style.animationPlayState = 'paused';
            });
        };
        
        const handleMouseLeave = () => {
            const slides = container.querySelectorAll('.Carsoul-ProductContainer');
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

    const Products = getProducts();

    return(
        <div className='Carousel-container' ref={containerRef}>
            {Products.map((product, index) => createProductSlides({
                name: product.name,
                price: product.price,
                id: product.id,
                index: index,
                totalProducts: Products.length
            })
            )}
        </div>
    )
}

export default Carousel