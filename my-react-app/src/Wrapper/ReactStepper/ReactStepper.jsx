import {useState} from "react"
import StepperComp from "./../../Components/StepperComp/StepperComp"
export default function ReactStepper(){
    const [currentState, setCurrentState] = useState(0)
    const formData = [{
        id: 1,
        content: "Personal Info",
        formData: "Please enter your personal details"
    },
{
        id: 2,
        content: "Account Info",
        formData: "Please enter your account details"
    },
{
        id: 3,
        content: "Payment",
        formData: "Please enter your payment details"
    },
{
        id: 4,
        content: "Confirmation",
        formData: "Please confirm your details"
    }]

    const decreaseProgressBar = () => {
        if(currentState == 0) return;
        setCurrentState(prev => prev-1)
    }

    const increaseProgressBar = ()=> {
        if(currentState == 4) return;
        setCurrentState(prev => prev+1)
    }


    return <div className="pageWrapper">
        <div className="formDataWrapper">{formData.map(ele =>{
            return <><StepperComp text={ele.content} num={ele.id} selectedState={currentState}/>
            {console.log(currentState, ele , "oooo")}
            {ele.id < 4 && <div className={`${currentState>ele.id && "blueCircle"} verticalLine`}></div>}
            </>
        })}
        </div>
        <div>{formData.filter(ele => {
            return ele.id == currentState
        })[0]?.["formData"]}</div>
        <div className="btnWrapper">
            <button className="btn" onClick={decreaseProgressBar}>Back</button>
            <button className="btn" onClick={increaseProgressBar}>Continue</button>
            
        </div>
    </div>
}