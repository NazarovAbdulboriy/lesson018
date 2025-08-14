import axios from "axios";

export const api = axios.create({
    baseURL: "https://dummyjson.com/"
})

export const api2 = axios.create({
    baseURL: "https://689c859458a27b18087e83e8.mockapi.io/"
})