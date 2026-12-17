import axios from 'axios';
export const api = axios.create({baseURL:import.meta.env.VITE_API_BASE_URL||'http://localhost:5000/api/v1',withCredentials:true});
let refreshing;
api.interceptors.response.use(r=>r,async error=>{const config=error.config;const url=config?.url||'';if(error.response?.status===401&&config&&!config._retried&&!url.includes('/auth/login')&&!url.includes('/auth/refresh')){config._retried=true;try{refreshing??=api.post('/auth/refresh').finally(()=>{refreshing=undefined});await refreshing;return api(config)}catch{}}const message=error.response?.data?.error?.message||error.response?.data?.message||error.message||'Request failed';return Promise.reject(new Error(message))});
export const read=(key,fallback)=>{try{const value=localStorage.getItem(`fieldnotes:${key}`);return value?JSON.parse(value):fallback}catch{return fallback}};
export const write=(key,value)=>{localStorage.setItem(`fieldnotes:${key}`,JSON.stringify(value));return value};
export const upsert=(key,item)=>{const list=read(key,[]),i=list.findIndex(x=>x.id===item.id);if(i<0)list.unshift(item);else list[i]=item;write(key,list);return item};
export const remove=(key,id)=>write(key,read(key,[]).filter(x=>x.id!==id));
