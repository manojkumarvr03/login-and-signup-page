import { Link } from "react-router-dom";

//import React from 'react'
export default function Login ()  {
  return (
    <div className="container py-5">
        <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-md-8 col-lg-6">
                <div className="card shadow-sm">
                    <div className="card-body p-4">
                        <h3 className="mb-4 text-center">Create Account</h3>
                        <form>
                            <div className='mb-3'>
                             <label className="form-label">Email or UserName</label>
                                    <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    placeholder="Enter your email or UserName"
                                    required/>
                                    </div>

                                    <div className='mb-3'>
                             <label className="form-label">Password</label>
                                    <input
                                    type="password"
                                    name="password"
                                    className="form-control"
                                    placeholder="Enter your pessword"
                                    required/>
                                    </div>
                                    <button type="submit" className="btn btn-primary w-100">Login</button>
                        </form>
                        <div className='text-center mt-3'></div>
                        <span>Mot Regestered</span>
                        <Link to="/signup">Signup</Link>
                    </div>
                </div>         
            </div>
        </div>      
    </div>
  )
}