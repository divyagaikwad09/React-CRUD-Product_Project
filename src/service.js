import axios from "axios"

export const getallproduct=()=>{
    return axios.get(`http://localhost:8081/products`)
};

export const addproduct=(product)=>{
    return axios.post(`http://localhost:8081/products`,product)
};

export const deleteproduct=(id)=>{
    return axios.delete(`http://localhost:8081/products/${id}`)
};

export const updateproduct=(id,product)=>{
    return axios.put(`http://localhost:8081/products/${id}`,product)
}