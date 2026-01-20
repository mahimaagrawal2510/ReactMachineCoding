import "./styles.css"
export default function PaginationComp({totalPages, currentPage, setCurrentPage}){
    console.log(totalPages)
    const nextBtn = () => {
        if(currentPage == totalPages) return;
        setCurrentPage(currentPage+1)
    }

    const prevBtn = () => {
        
        if(currentPage == 1) return
        setCurrentPage(currentPage-1)
    }

    return <>
    <div className="btnWrapper" >
        <button className="btn" onClick={prevBtn}>Prev</button>
        {
            [...Array(totalPages).keys()].map((_,i) => i+1 ).map(ele => {
                return <button onClick={()=>{setCurrentPage(ele)}} className={`btn ${ele == currentPage ? "selected" : ""} `}>{ele}</button>
            })
        }
        <button className="btn" onClick={nextBtn}>Next</button>
     </div>
    </>
}