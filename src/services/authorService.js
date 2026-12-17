import {api} from './storage';
const norm=x=>({...x,id:String(x.id||x._id),social:x.social||x.socials});
export const authorService={async getAllAuthors(){return (await api.get('/authors')).data.data.map(norm)},async createAuthor(x){return norm((await api.post('/admin/authors',x)).data.data)},async updateAuthor(id,x){return norm((await api.patch(`/admin/authors/${id}`,x)).data.data)},async deleteAuthor(id){await api.delete(`/admin/authors/${id}`)}};
