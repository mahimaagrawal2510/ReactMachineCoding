import {useState, useEffect, useRef} from "react";
import "./styles.css"
export default function Carousel(){

    let imagesArray = ["https://picsum.photos/id/5/5000/3334","https://picsum.photos/id/6/5000/3333","https://picsum.photos/id/7/4728/3168","https://picsum.photos/id/8/5000/3333"
,"https://picsum.photos/id/9/5000/3269","https://picsum.photos/id/10/2500/1667"
,"https://picsum.photos/id/12/2500/1667","https://picsum.photos/id/11/2500/1667","https://picsum.photos/id/13/2500/1667","https://picsum.photos/id/14/2500/1667"]
        const [selectedImage, setSelectedImage] = useState(0);
        const timerId = useRef(null);
        const prevImage = () => {
            if(selectedImage == 0) {
                setSelectedImage(imagesArray.length -1)
                return
            }
            setSelectedImage(selectedImage-1)
        }
        const nextImage = () => {
            
            if(selectedImage == imagesArray.length -1){ 
                setSelectedImage(0);
                return;
            }
            setSelectedImage(selectedImage+1)
        }

        const hoverImageHandler = () => {
            startSelfCarousel()
        }

        const startSelfCarousel = () => {
            timerId.current = setInterval(() => {
                setSelectedImage(prev => prev < imagesArray.length - 1 ? prev + 1 : 0)
            }, 1000);
        }
        useEffect(() => {
            return () => clearInterval(timerId.current);
        }, []);
            

        const stopCarousel = () => {
            clearInterval(timerId.current)
        }

    return <div className="sectionWrapper">
        <button className="btn" onClick={prevImage}>Prev</button>
        <img height={"300px"} width={"300px"} src={imagesArray[selectedImage]} onMouseEnter={hoverImageHandler} onMouseLeave={stopCarousel}/>
        <button className="btn" onClick={nextImage}>Next</button>
    </div>
}