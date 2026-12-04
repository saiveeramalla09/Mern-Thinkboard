import axios from "axios";

// IN PRODUCTION  WE DONT HAVE LOCALHOST SO WE HAVE TO MAKE IT BE DYNAMIC -- 

const BASE_URL = import.meta.env.MODE === "development"? 'http://localhost:8000/api/' : "/api"

const api = axios.create({
    baseURL : BASE_URL
})

export default api;