import "./styles.css"
export default function StepperComp({text, num, selectedState}){
    
    return <div className="sectionWrapper" >
        <div className={`circle ${selectedState >= num && `blueCircle`}`}>{num}</div>
        {text}
    </div>
}