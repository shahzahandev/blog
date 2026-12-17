import {createContext,useCallback,useContext,useEffect,useState} from 'react';
import {blogService} from '../services/blogService';import {categoryService} from '../services/categoryService';import {authorService} from '../services/authorService';
const Context=createContext(null);
export function BlogProvider({children}){const [blogs,setBlogs]=useState([]),[categories,setCategories]=useState([]),[authors,setAuthors]=useState([]),[settings,setSettings]=useState(()=>{try{return JSON.parse(localStorage.getItem('fieldnotes:settings'))||{name:'Fieldnotes',description:'Ideas for a life well lived',email:'hello@fieldnotes.studio'}}catch{return {name:'Fieldnotes',description:'Ideas for a life well lived',email:'hello@fieldnotes.studio'}}});
const refresh=useCallback(async()=>{const [b,c,a]=await Promise.all([blogService.getAllBlogs(),categoryService.getAllCategories(),authorService.getAllAuthors()]);setBlogs(b);setCategories(c);setAuthors(a)},[]);useEffect(()=>{refresh()},[refresh]);
const run=async(fn)=>{const result=await fn();await refresh();return result};const saveSettings=(s)=>{setSettings(s);localStorage.setItem('fieldnotes:settings',JSON.stringify(s))};
return <Context.Provider value={{blogs,categories,authors,settings,refresh,run,saveSettings}}>{children}</Context.Provider>}
export const useBlog=()=>useContext(Context);
