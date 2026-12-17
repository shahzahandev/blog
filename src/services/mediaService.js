import {api} from './storage';
const norm=x=>({...x,id:String(x.id||x._id),url:x.secureUrl||x.url,name:x.originalFilename||x.name,size:x.size?`${Math.round(x.size/1024)} KB`:x.size});
export const mediaService={async getAllMedia(){return (await api.get('/admin/media')).data.data.map(norm)},async uploadMedia(file){const body=new FormData();body.append('image',file);return norm((await api.post('/admin/media',body,{headers:{'Content-Type':'multipart/form-data'}})).data.data)},async deleteMedia(id){await api.delete(`/admin/media/${id}`)}};
