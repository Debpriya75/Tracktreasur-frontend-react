import axios from "axios";

const axiosConfig=axios.create({
     baseURL:"https://localhost:5173",
     headers: {
         "Content-type":"application/json",
         Accept: "application/json"
     }
})