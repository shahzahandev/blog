import dotenv from 'dotenv';
dotenv.config({path:new URL('../../.env',import.meta.url)});
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User,Category,Author,Blog } from './models.js';
import {initialCategories} from '../../src/data/categories.js';
import {initialAuthors} from '../../src/data/authors.js';
import {initialBlogs} from '../../src/data/blogs.js';
await mongoose.connect(process.env.MONGODB_URI);
const email=process.env.ADMIN_EMAIL; const password=process.env.ADMIN_PASSWORD;
if(!email||!password||password==='replace-with-a-strong-password') throw new Error('Set ADMIN_EMAIL and a strong ADMIN_PASSWORD in .env first.');
await User.updateOne({email:email.toLowerCase()},{$set:{name:process.env.ADMIN_NAME||'Fieldnotes Admin',email:email.toLowerCase(),passwordHash:await bcrypt.hash(password,12),role:'admin'}},{upsert:true});
const categoryIds={},authorIds={};
for(const c of initialCategories){const x=await Category.findOneAndUpdate({slug:c.slug},{$set:{name:c.name,slug:c.slug,description:c.description,image:c.image,color:c.color}},{upsert:true,new:true});categoryIds[c.id]=x._id}
for(const a of initialAuthors){const x=await Author.findOneAndUpdate({email:a.email},{$set:{name:a.name,email:a.email,bio:a.bio,avatar:a.avatar,socials:a.social}},{upsert:true,new:true});authorIds[a.id]=x._id}
for(const b of initialBlogs){await Blog.findOneAndUpdate({slug:b.slug},{$set:{...b,_id:undefined,id:undefined,categoryId:categoryIds[b.categoryId],authorId:authorIds[b.authorId]}},{upsert:true,new:true,setDefaultsOnInsert:true})}
console.log(`Seeded ${initialBlogs.length} demo stories, ${initialCategories.length} categories, ${initialAuthors.length} authors, and the admin account.`); await mongoose.disconnect();
