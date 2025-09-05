import {Component} from 'react'
import Cookie from 'js-cookie'
import {Redirect} from 'react-router-dom'
import "./index.css"
import { Link } from 'react-router-dom/cjs/react-router-dom.min'

class Login extends Component {
  state = {username: '', password: '', errorMsg: '', pType: 'password'}

  formSubmit = async event => {
    event.preventDefault()
    const {username, password} = this.state
    


   const options={
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username,password }),
    }
    const apiUrl = `http://localhost:4000/login`
    const response = await fetch(apiUrl, options)
    const resData = await response.json()
    console.log(response, resData)
    alert("Login Successfully!!");
    if (response.ok) {
      this.loginSuccess(resData.jwt_token)
      
    } else {
      this.loginFail(resData.error_msg)
    }
  }

  loginFail = msg => {
    this.setState({errorMsg: msg})
  }

  loginSuccess = jwtToken => {
    const {history} = this.props
    Cookie.set('jwt_token', jwtToken, {expires: 10})
    history.replace('/')
  }

  fUser = event => {
    this.setState({username: event.target.value})
  }

  fPass = event => {
    this.setState({password: event.target.value})
  }

  fCheckBox = () => {
    this.setState(preState => {
      const {pType} = preState
      if (pType === 'text') {
        return {pType: 'password'}
      }
      return {pType: 'text'}
    })
  }

  render() {
    const {username, password, errorMsg, pType} = this.state
    const jwtToken = Cookie.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className='login-card'>
        <div className='login-form'>
          <h1>tracker</h1>
          <form onSubmit={this.formSubmit}>
            <div>
              <label htmlFor="user">Username</label>
              <input
                value={username}
                onChange={this.fUser}
                id="user"
                type="text"
              />
            </div>
            <div>
              <label htmlFor="pass">Password</label>
              <input
                value={password}
                onChange={this.fPass}
                id="pass"
                type={pType}
              />
            </div>
            <div>
              <input onChange={this.fCheckBox} type="checkbox" id="check" />
              <label htmlFor="check">Show password</label>
            </div>
            <button type="submit">Login</button>
            {errorMsg !== '' && <p>*{errorMsg}</p>}
            

            <p>Register <Link to="/signup"><span>here</span></Link>!</p>
          </form>
        </div>
      </div>
    )
  }
}

export default Login