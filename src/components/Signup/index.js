import { Component } from "react"
import "./index.css"
import Cookie from "js-cookie"
import { Link } from "react-router-dom/cjs/react-router-dom.min"


class Signup extends Component{
    state={username:"",password:"",confirmPass:"",pType:"password",cError:false,role:"E"}

    updatePass=(event)=>{
        console.log(event.target.value)
        this.setState(prev=>({password:event.target.value}))
    }

    updateUser=(event)=>{
        console.log(event.target.value)
        this.setState(prev=>({username:event.target.value}))
    }

    
    updateConPass=(event)=>{
        console.log(event.target.value)
        
        this.setState(prev=>{
            const {password}=this.state 
            console.log(password,event.target.value)
            if (password!==event.target.value){
               return {...prev,confirmPass:event.target.value,cError:true}
            }
            return {...prev,confirmPass:event.target.value,cError:false}})
    }

   
   changeOption=()=>{
        this.setState(prev=>{
            if (prev.role==="E"){
                return {...prev,role:"pm"}
            }
            return {...prev,role:"E"}
        })
    }


    AddUser=async(event)=>{
    event.preventDefault()
    const {username, password,cError} = this.state

    

   if (cError){
    console.log("Re-enter password")
    return 
   }
   const options={
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username,password }),
    }
    const apiUrl = `http://localhost:4000/adduser`
    const response = await fetch(apiUrl, options)
    const resData = await response.json()
    
    alert("user Added!!");
    console.log(response, resData)
    if (response.ok) {
      this.loginSuccess(resData.jwt_token)
      
    } else {
      this.loginFail(resData.error_msg)
    }
  }
CheckBox = () => {
    this.setState(preState => {
      const {pType} = preState
      if (pType === 'text') {
        return {pType: 'password'}
      }
      return {pType: 'text'}
    })
  }

  loginFail = msg => {
      this.setState({errorMsg: msg})
    }
  
    loginSuccess = jwtToken => {
      const {history} = this.props
      Cookie.set('jwt_token', jwtToken, {expires: 10})
      history.replace('/')
    }


    render() {
        const {username,password,confirmPass,pType,cError,role}=this.state
        console.log(password,confirmPass,cError)
    return <div className="Signup-card">
        <form onSubmit={this.AddUser} className="login-form">
            <label htmlFor="user">Username</label>
            <input onChange={this.updateUser} value={username} id="user" placeholder="username" type="text"/>
            <label htmlFor="role">Role</label>
          <select id="role" onChange={this.changeOption} value={role} >
            <option value="E">Employee</option>
            <option value="pm">Project Manager</option>
          </select>
            <label htmlFor="password">Enter Password</label>
            <input onChange={this.updatePass} value={password} id="password" placeholder="New password" type={pType}/>
            
            <label htmlFor="password">Confirm Password</label>
            <input onChange={this.updateConPass} value={confirmPass} id="password" placeholder="confirm password" 
                type={pType}/>
            <button type="submit">Signup</button>
            <div>
              <input onChange={this.CheckBox} type="checkbox" id="check" />
              <label htmlFor="check">Show password</label>
            </div>
            {cError && <p>Not matched password</p>}
            <p>Login <Link to="/login"><span>here</span></Link>!</p>
        </form>
    </div>}
}



export default Signup