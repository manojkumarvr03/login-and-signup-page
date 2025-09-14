import React from 'react'
import { Link } from 'react-router-dom'

export default function Signup ()  {
  return (
    <div className="container py-5">
        <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-md-8 col-lg-6">
                <div className="card shadow-sm">
                    <div className="card-body p-4">
                        <h3 className="mb-4 text-center">Create Account</h3>
                        <form>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">First name</label>
                                    <input
                                    type="text"
                                    name="first name"
                                    className="form-control"
                                    placeholder="Enter your first name"
                                    required/>

                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">First name</label>
                                    <input
                                    type="text"
                                    name="first name"
                                    className="form-control"
                                    placeholder="Enter your last name"
                                    required/>

                                </div>

                            </div>
                            <div className='mb-3'>
                             <label className="form-label">Email</label>
                                    <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    placeholder="Enter your email"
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

                                    <div className='mb-3'>
                             <label className="form-label">Email</label>
                                    <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                    required/>
                                    </div>
                                    <button type="submit" className="btn btn-primary w-100"> Signup</button>
                        </form>
                        <div className='text-center mt-3'></div>
                        <span>Alredy have an account?</span>
                     <span>Mot Regestered</span>
                    <Link to="/login">Login</Link>
                    </div>
                </div>         
            </div>
        </div>      
    </div>
  )
}