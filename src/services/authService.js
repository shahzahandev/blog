import {api} from './storage';


export const authService={async me(){return (await api.get('/auth/me')).data.data},async login(email,password){return (await api.post('/auth/login',{email,password})).data.data},async logout(){await api.post('/auth/logout')}};
