import {api} from './storage';
const norm=x=>({...x,id:String(x.id||x._id)});
export const categoryService={async getAllCategories(){return (await api.get('/categories')).data.data.map(norm)},async createCategory(x){return norm((await api.post('/admin/categories',x)).data.data)},async updateCategory(id,x){return norm((await api.patch(`/admin/categories/${id}`,x)).data.data)},async deleteCategory(id){await api.delete(`/admin/categories/${id}`)}};
