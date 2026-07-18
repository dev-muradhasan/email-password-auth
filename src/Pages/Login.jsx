import { sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";
import React, { useRef, useState } from "react";
import { Link } from "react-router";
import { auth } from "../Firebase/Firebase.init";

const Login = () => {
    const [error,setError] = useState('');
    const [login,setLogin] = useState(false)
    const emailRef = useRef()

    const handleLogin = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(email, password)

        setError('')
        setLogin(false)

        signInWithEmailAndPassword(auth, email, password)
        .then(result=>{
            console.log(result.user)
            setLogin(true)
            if(!result.user.emailVerified){
                alert('Please verify your email!')
            }
        })
        .catch(err=>{
            console.log(err.message)
            setError(err.message)
        })
    }

    const handleForgetPassword = () =>{
        const email = emailRef.current.value
        console.log('forget password', email)
        sendPasswordResetEmail(auth, email)
        .then(()=>{
            alert('Please check your email!')
        })
        .catch(err=>{
            setError(err.message)
        })
    }

  return (
    <div className="card bg-base-100 w-full mx-auto my-10 max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-3xl font-bold text-center">Login now!</h1>
        <form onSubmit={handleLogin}>
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              ref={emailRef}
              placeholder="Email"
            />
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Password"
            />
            <div onClick={handleForgetPassword}>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Login</button>
          </fieldset>
          {error && <p className="text-red-500">{error}</p>}
          {login && <p className="text-green-500">Logged In successfully!</p>}
        </form>
        <p>
          New to our Website? Please{" "}
          <Link to={"/register"} className="text-blue-500 underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
