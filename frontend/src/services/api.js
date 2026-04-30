import axios from "axios";

const API = axios.create({
    //sambung ke backend
    baseURL: "http://localhost:3000", 
});

export default API;