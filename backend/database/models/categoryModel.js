import {Schema, model} from 'mongoose';

const categorySchema= new Schema({
    name:{
        type:String,
        required:true,
        trim:true,
        minlength:3,
        maxlength:100,
        unique:true
    },
    image:{
        type:String,
        required:true,
    }
},{timestamps:true}
);
categorySchema.post('init', function(doc){
    if(doc.image){
      doc.image= `${process.env.BASE_URL}/uploads/category/${doc.image}`;
    }
});
    

export const categoryModel= model('Category',categorySchema);