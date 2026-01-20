import axios from "axios";
import {useState, useEffect} from "react";
import PaginationComp from "./../../Components/PaginationComp/PaginationComp"
export default function ReactPagination(){
    const [imagesData, setImageData] = useState([])
    const totalImages = 102;
    const [currentPage, setCurrentPage] = useState(1)
    useEffect(()=>{
        getImagesData()
    }, [])

    function getImagesData(){
        axios.get("https://picsum.photos/v2/list?page=" + currentPage + "&limit=5").then(res => {
            setImageData(res.data)
            console.log(res.data)
        })
    }

    useEffect(()=>{
        getImagesData()
    }, [currentPage])
    
    return <>
        {imagesData.map(img => {
            return <img src={img.download_url} height={"500px"} width={"500px"}/>
        })}
        {totalImages > 5 && <PaginationComp setCurrentPage={setCurrentPage} currentPage={currentPage} totalPages={Math.ceil(totalImages/5)} />}
    </>
}