import {useState} from "react";
import "./styles.css";
export default function ToastComponent(){
    const [notis, setNotis] = useState([
        {
            id: 1,
            text: "Success Notification",
            color: "green"
        },
         {
            id: 2,
            text: "Warning Notification", 
            color: "yellow"
        },
         {
            id: 3,
            text: "Info Notification",
            color: "blue"
        },
         {
            id: 4,
            text: "Error Notification",
            color: "red"
        },
    ])
    const [notificationsData, setNotificationsData] = useState([])

    const notificationsHandler = (event) => {
        let timerID = setTimeout(()=>{
            setNotificationsData(prev => prev.filter(elem => {
                return elem.timerID !== timerID
            }))
        }, 5000);
        let notification = notis.filter(ele => {
            return ele.id == parseInt(event.target.id)
        })
        let notiData = [...notificationsData]
        notiData.push({...notification[0], ...{timerID}})
        console.log(notiData)
        setNotificationsData(notiData);
        
    }

    const removeNotificationHandler = (event) => {
        // clearTimeout(parseInt(event.target.id.replace("noti-", "")))
        setNotificationsData(notificationsData.filter(ele => {
            return ele.timerID !== parseInt(event.target.id.replace("noti-", ""))
        }))
    }
    return <div>
        <div>
            <button id="1" onClick={notificationsHandler}>Success toast</button>
            <button id="2" onClick={notificationsHandler}>Warning toast</button>
            <button id="3" onClick={notificationsHandler}>Info toast</button>
            <button id="4" onClick={notificationsHandler}>Error toast</button>
        </div>
        <div className="parentWrapper">
    {notificationsData.map((not) => {
        return <div key={not.timerID} style={{background: `${not.color}`}} className={`toastComp`}>
            <div>{not.text}</div>
            <div id={`noti-${not.timerID}`} onClick={removeNotificationHandler}>X</div>
        </div>
    })}
    </div>
    </div>
}