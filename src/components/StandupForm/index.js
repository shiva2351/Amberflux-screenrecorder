import { Component } from "react"
import "./index.css"
import Cookie from "js-cookie"
import Header from "../Header"

class StandupFrom extends Component{
    state={yesterday:"",today:"",blocker:""}

    updateyesterday=(event)=>{
        this.setState(prev=>({yesterday:event.target.value}))
    }

    updateToday=(event)=>{
        console.log(event.target.value)
        this.setState(prev=>({today:event.target.value}))
    }
    
    
    updateBlocker=(event)=>{
        console.log(event.target.value)
        this.setState(prev=>({blocker:event.target.value}))
    }


    AddLog= async(event)=>{
        event.preventDefault()
        const {yesterday,today,blocker}=this.state
        const username="shiva";
        const date=new Date();
        const details={username, yesterday,today,blocker,date};
        const token=Cookie.get("jwt_token") 
   const options={
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "authorization":`Bearer ${token}`
      },body:JSON.stringify(details)
    }
    const apiUrl = `http://localhost:4000/addlog`
    const response = await fetch(apiUrl, options)
    const resData = await response.json()
    
    alert("log Added!!");
    console.log(response, resData)
    if (response.ok) {
      console.log("success")
    } else {
      console.log("error")
    }
    
    }
    render() {
    
        const {yesterday,today,blocker}=this.state
        console.log(yesterday,today,blocker)
    return <div>
        <Header/>
<div className="standup-card">
        <form onSubmit={this.AddLog} className="login-form">

            <label htmlFor="user">what did you do yesterday?</label>
            <textarea placeholder="what did you do yesterday?"></textarea>

            <label htmlFor="password">what will you do today?</label>
            <textarea onChange={this.updateToday} value={today} id="password" placeholder="what will you do today?" type="text"></textarea>
            
            <label htmlFor="b-text">Any blockers?</label>
            <textarea onChange={this.updateBlocker} value={blocker} id="b-text" placeholder="Any blockers?" type="text"></textarea>

            <button type="submit">submit</button>
        </form></div>
    </div>}
}

export default StandupFrom
