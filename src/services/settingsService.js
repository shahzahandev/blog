import {api} from './storage';
const fromApi=s=>({name:s.websiteName||'Fieldnotes',logo:s.logoUrl||'',description:s.description||'',email:s.contactEmail||'',...s.socials,metaTitle:s.defaultSeo?.metaTitle||'',metaDescription:s.defaultSeo?.metaDescription||''});
const toApi=s=>({websiteName:s.name,logoUrl:s.logo,description:s.description,contactEmail:s.email,socials:{instagram:s.instagram,pinterest:s.pinterest,linkedin:s.linkedin},defaultSeo:{metaTitle:s.metaTitle,metaDescription:s.metaDescription}});
export const settingsService={async get(){return fromApi((await api.get('/settings')).data.data)},async save(s){return fromApi((await api.patch('/admin/settings',toApi(s))).data.data)}};
