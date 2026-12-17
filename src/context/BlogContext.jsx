import {createContext,useCallback,useContext,useEffect,useState} from 'react';import toast from 'react-hot-toast';
import {blogService} from '../services/blogService';import {categoryService} from '../services/categoryService';import {authorService} from '../services/authorService';
import {settingsService} from '../services/settingsService';
import {tr} from './LanguageContext';
const Context=createContext(null);
export function BlogProvider({children}){const [blogs,setBlogs]=useState([]),[categories,setCategories]=useState([]),[authors,setAuthors]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(null),[settings,setSettings]=useState({name:'Fieldnotes',description:'Ideas for a life well lived',email:'hello@fieldnotes.studio'});
const refresh=useCallback(async()=>{setLoading(true);try{const [b,c,a,s]=await Promise.all([blogService.getAllBlogs(),categoryService.getAllCategories(),authorService.getAllAuthors(),settingsService.get()]);setBlogs(b);setCategories(c);setAuthors(a);setSettings(s);setError(null)}catch(e){setError(e);toast.error(`${tr('Could not load publication data')}: ${tr(e.message)}`);throw e}finally{setLoading(false)}},[]);useEffect(()=>{refresh().catch(()=>{})},[refresh]);
const refreshAdmin=useCallback(async()=>{const [b,c,a]=await Promise.all([blogService.getAdminBlogs(),categoryService.getAllCategories(),authorService.getAllAuthors()]);setBlogs(b);setCategories(c);setAuthors(a)},[]);
const run=async(fn)=>{const result=await fn();await refresh();return result};const saveSettings=async(s)=>{const result=await settingsService.save(s);setSettings(result);return result};
return <Context.Provider value={{blogs,categories,authors,settings,refresh,refreshAdmin,run,saveSettings,loading,error}}>{children}</Context.Provider>}
export const useBlog=()=>useContext(Context);
