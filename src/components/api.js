import axios from "axios";

const API = axios.create({
    baseURL:'http://localhost:4000'
})
API.interceptors.request.use(()=>{
    const token = localStorage.getItem('token');
    if(token) mergeConfig.headears.authorization =`bear ${token}`
    return Config;
})