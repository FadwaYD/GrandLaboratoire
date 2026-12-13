import axios from 'axios';
const api=axios.create({baseURL:'/api'});
api.interceptors.request.use(c=>{const t=localStorage.getItem('gl_token');if(t)c.headers.Authorization='Bearer '+t;return c});
export const img=p=>p?.image_url||'/lab.png';
export default api;
