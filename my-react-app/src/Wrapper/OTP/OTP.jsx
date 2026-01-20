import { useEffect, useState, useRef } from "react";
import "./styles.css";
export default function OTP(){
    const [currentId, setCurrentId] = useState(1);
    const inputRefs = useRef({});

    useEffect(() => {
        if (inputRefs.current[currentId]) {
            inputRefs.current[currentId].focus();
        }
    }, [currentId])

    const shiftControlHandler = (event) => {
        if(event.key == "ArrowRight"){
            if(currentId == 6) return
            setCurrentId(prev => prev+1)
        }else if(event.key == "ArrowLeft"){
            if(currentId == 1) return;
            setCurrentId(prev => prev-1)
        }else if(event.key == "Backspace"){
            if(currentId == 1) return;
            setCurrentId(prev => inputRefs.current[currentId]["value"] ? prev : prev-1)
        }
        else if(isNaN(parseInt(event.key))){
            event.preventDefault();
            return;
        }
    }

    const handleOTPBar = (event) => {
        if(!isNaN(parseInt(event.target.value))){
            if(currentId == 6) return
            setCurrentId(prev => prev+1)
        }
        
    }

    const submitButtonHandler = () => {
        let flag = true
        for(let i=1;i<Object.entries(inputRefs.current).length; i++){
            if(!inputRefs.current[i].value && flag ){
                flag= false
            }
        }
        if(!flag) alert("Failure");
        else alert("Success")
    }

    return <>{<>
        <div>
        <input ref={(el) => inputRefs.current[1] = el}
         onChange={handleOTPBar}
         onKeyDown={shiftControlHandler} onClick={() => setCurrentId(1)} type="text" maxLength={1} id={1}/>
        <input ref={(el) => inputRefs.current[2] = el} onChange={handleOTPBar} onKeyDown={shiftControlHandler} onClick={() => setCurrentId(2)} type="text" maxLength={1} id={2}/>
        <input ref={(el) => inputRefs.current[3] = el} onChange={handleOTPBar} onKeyDown={shiftControlHandler} onClick={() => setCurrentId(3)} type="text" maxLength={1} id={3}/>
        <input ref={(el) => inputRefs.current[4] = el} onChange={handleOTPBar} onKeyDown={shiftControlHandler} onClick={() => setCurrentId(4)} type="text" maxLength={1} id={4}/>
        <input ref={(el) => inputRefs.current[5] = el} onChange={handleOTPBar} onKeyDown={shiftControlHandler} onClick={() => setCurrentId(5)} type="text" maxLength={1} id={5}/>
        <input ref={(el) => inputRefs.current[6] = el} onChange={handleOTPBar} onKeyDown={shiftControlHandler} onClick={() => setCurrentId(6)} type="text" maxLength={1} id={6}/>

        </div>
        <div>
            <button onClick={submitButtonHandler}>Submit</button>
        </div>
    </>}</>
}