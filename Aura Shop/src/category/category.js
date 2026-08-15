import React from "react";
import './category.css'
import Carousel from "../Carousel/carousel";
import flame from '../pics/categories/sacred flame.png'
import dreamCatcher from '../pics/categories/dream catcher.png'
import meditation from '../pics/categories/meditation.png'
import odor from '../pics/categories/odor.png'

const Categories = () => {

    return (
        <div className='Categories-container'>

            <div className="Category type1">
                <div className="Category-About ">
                    <img className='Category-Img' alt="cat-pic" src={flame}></img>
                    <span className='CategoryName'>Sacred Light & Flame</span>
                    <div className="Category-description">
                       <p>
                        Ignite your intention. From cleansing smudges to chakra-balancing wax, these candles are crafted to burn away the old and illuminate your highest path. Light one up and let the flame do the healing.
                        </p> 
                    </div>
                    
                </div>

                <div className="Category-Carousel-container">
                        <Carousel categoryName={'SacredLightFlame'}/>
                </div>
            </div>

            <div className="Category type2">
                <div className="Category-About">
                    <img className='Category-Img' alt="cat-pic" src={dreamCatcher}></img>
                    <span className='CategoryName'>Dream Weaving & Protection</span>
                    <div className="Category-description">
                        <p>
                            Guard your sleep and filter your energy. Our dream catchers and protective charms are hand-woven with intention, designed to catch nightmares, ward off negativity, and ensure you wake up feeling spiritually safe and refreshed.
                        </p>
                    </div>
                </div>

                <div className="Category-Carousel-container">
                        <Carousel categoryName={'DreamWeavingProtection'}/>
                </div>
            </div>

            <div className="Category type1">
                <div className="Category-About">
                    <img className='Category-Img' alt="cat-pic" src={meditation}></img>
                    <span className='CategoryName'>Meditation & Minfulness Tools</span>
                    <div className="Category-description">
                    <p>
                        Deepen your practice with tools that anchor you in the now. From singing bowls that clear the air to cushions that support your posture, this collection helps you find stillness, focus, and inner silence one breath at a time.
                    </p>
                    </div>
                </div>

                <div className="Category-Carousel-container">
                        <Carousel categoryName={'MeditationMindfulnessTools'}/>
                </div>
            </div>

            <div className="Category type2">
                <div className="Category-About">
                    <img className='Category-Img' alt="cat-pic" src={odor}></img>
                    <span className='CategoryName'>Crystal Essence & Body Adornments</span>
                    <div className="Category-description">
                    <p>
                        Wear your magic. Whether it's a raw amethyst pendant, a protective pocket stone, or a cleansing body oil, these adornments are meant to keep your aura vibrating high wherever you go.
                    </p>
                    </div>
                </div>

                <div className="Category-Carousel-container">
                        <Carousel categoryName={'CrystalEssenceBodyAdornments'}/>
                </div>
            </div>

        </div>
    );  
}

export default Categories