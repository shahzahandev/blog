import mongoose from 'mongoose';

const {Schema,model}=mongoose;
const slug={type:String,required:true,unique:true,trim:true,lowercase:true,index:true};
export const slugify=value=>String(value||'').normalize('NFKC').toLowerCase().trim().replace(/[^\p{L}\p{N}\p{M}]+/gu,'-').replace(/^-+|-+$/g,'');

const blogSchema=new Schema({
  title:{type:String,required:true,trim:true},slug,excerpt:{type:String,default:''},content:{type:String,default:''},
  coverImage:{type:String,default:''},categoryId:{type:Schema.Types.ObjectId,ref:'Category'},authorId:{type:Schema.Types.ObjectId,ref:'Author'},
  tags:[String],publishedAt:Date,status:{type:String,enum:['draft','published'],default:'draft',index:true},featured:{type:Boolean,default:false},
  views:{type:Number,default:0,min:0},readingTime:{type:String,default:'1 min read'},seo:{metaTitle:String,metaDescription:String}
},{timestamps:true});
blogSchema.index({title:'text',excerpt:'text',content:'text'});
blogSchema.pre('validate',function(){this.slug=slugify(this.slug)||slugify(this.title)});
export const Blog=model('Blog',blogSchema);

const categorySchema=new Schema({name:{type:String,required:true,trim:true},slug,description:String,image:String,color:String},{timestamps:true});
categorySchema.pre('validate',function(){this.slug=slugify(this.slug)||slugify(this.name)});
export const Category=model('Category',categorySchema);

const authorSchema=new Schema({name:{type:String,required:true,trim:true},email:{type:String,required:true,lowercase:true,unique:true},bio:String,avatar:String,socials:{type:Map,of:String}},{timestamps:true});
export const Author=model('Author',authorSchema);
export const User=model('User',new Schema({name:{type:String,required:true},email:{type:String,required:true,unique:true,lowercase:true},passwordHash:{type:String,required:true,select:false},role:{type:String,enum:['admin','editor'],default:'admin'}},{timestamps:true}));
export const Media=model('Media',new Schema({originalFilename:String,publicId:{type:String,required:true},secureUrl:{type:String,required:true},contentType:String,size:Number},{timestamps:true}));
export const Settings=model('Settings',new Schema({websiteName:String,logoUrl:String,description:String,contactEmail:String,socials:Schema.Types.Mixed,defaultSeo:Schema.Types.Mixed},{timestamps:true}));
export const Contact=model('Contact',new Schema({name:{type:String,required:true},email:{type:String,required:true,lowercase:true},subject:String,message:{type:String,required:true}},{timestamps:true}));
export const Newsletter=model('Newsletter',new Schema({email:{type:String,required:true,unique:true,lowercase:true}},{timestamps:true}));
