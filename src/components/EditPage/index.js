import { Component } from "react"
import "./index.css"
import Cookie from "js-cookie"
import Header from "../Header"

class EditPage extends Component{
    state={taskList:[]}

    componentDidMount=()=>{
      
        this.getData()
    }
   getData = async event => {
  
   const token=Cookie.get("jwt_token")
   const options={
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "authorization":`Bearer ${token}`
      },
    }
    const apiUrl = 'http://localhost:4000/standups'
    const response= await fetch(apiUrl,options) 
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
    return<div className="entry-page">
      <Header/>
      <ul className="entry-ul"><li>Filter</li><li>Sort</li></ul>
        <ul className="entry-ul">
            <li>sl.no</li>
            <li>date</li>
            <li>Yesterday task</li>
            <li>Today task</li>
            <li>Blocker</li>
        </ul>
               <ul  className="entry-ul-2">
            {taskList.length===0?<p>no logs</p>:
     
                taskList.map(each=>{
                    const {date, yesterday ,today, blockers}=each
                    k+=1
                    return  <li key={k}><ul className="entry-ul"><li>{k}.</li>
            <li>{date}</li>
            <li>{yesterday}</li>
            <li>{today}</li>
            <li>{blockers}</li></ul></li>
                })}
                </ul>
        
    </div>}
}

export default EditPage