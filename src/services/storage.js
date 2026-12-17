import axios from 'axios';
export const api = axios.create({baseURL:import.meta.env.VITE_API_BASE_URL||'/api'});
export const read=(key,fallback)=>{try{const value=localStorage.getItem(`fieldnotes:${key}`);return value?JSON.parse(value):fallback}catch{return fallback}};
export const write=(key,value)=>{localStorage.setItem(`fieldnotes:${key}`,JSON.stringify(value));return value};
export const upsert=(key,item)=>{const list=read(key,[]),i=list.findIndex(x=>x.id===item.id);if(i<0)list.unshift(item);else list[i]=item;write(key,list);return item};
export const remove=(key,id)=>write(key,read(key,[]).filter(x=>x.id!==id));
