import { Component } from "react"
import "./index.css"

class Notifications extends Component{
    state={username:"user",password:"123",taskList:[]}

    componentDidMount=()=>{
        console.log("k")
        this.getData()
    }
   getData = async event => {
  //  const {username} = this.state
    const dateObj = new Date();

const hours = dateObj.getHours();
const minutes = dateObj.getMinutes();
const seconds = dateObj.getSeconds();

console.log(`${hours}:${minutes}:${seconds}`);
   // const options = {method: 'GET'}
    const apiUrl = 'http://localhost:4000/notifications'
    const response= await fetch(apiUrl) 
    //const rr=await r.json()
    //console.log(rr)
    //const response = await fetch(apiUrl, options)
    const resData = await response.json()
    console.log(resData, "resData",response.ok)
    if (response.ok) {
      this.setState(prev=>({...prev,taskList:resData}))
      console.log(this.state.taskList)
    } else {
      this.loginFail(resData.error_msg)
    }
  }

    render() {
        const {taskList}=this.state
        let k=0;
        console.log(taskList,"list")
    return<div className="entry-page">
        <ul className="entry-ul">
            <li>sl.no</li>
            <li>Name</li>
            <li>Status</li>
            <li>Time</li>
        </ul>
               <ul  className="entry-ul-2">
            {taskList.length===0?<p>no logs</p>:
     
                taskList.map(each=>{
                    const {time,status,username}=each
                    k+=1
                    return  <li><ul><li>{k} notifications</li>
            <li>{username}</li>
            <li>{status}</li>
            <li>{time}</li>
            </ul></li>
                })}
                </ul>
        
    </div>}
}

export default Notifications