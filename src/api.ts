import axios from 'axios';
import type { IgetPost } from './interface/getPost';
const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL
})

export const fetchPosts = async() => {
    const response = await apiClient.get('/blogs')
    return response.data
}

export const fetchIdByPost = async(id:string) => {
    const response = await apiClient.get(`/blogs/${id}`)
    return response.data
}

export const createPost = async(post:IgetPost) => {
    const response = await apiClient.post('/blogs',post)
    return response.data
};

