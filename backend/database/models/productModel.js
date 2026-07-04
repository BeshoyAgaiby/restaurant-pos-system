import {Schema,model} from 'mongoose';

const productSchema = new Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    price:{
        type:Number,
        required:true,
    },
    imageCover:{
        type:String,
        required:true,
    },
    isValid:{
        type:Boolean,
        default:true
    },
    categoryId:{
        type:Schema.Types.ObjectId,
        ref:'Category',
        required:true
    }
})

productSchema.post('init',function (doc) {
    if(doc.imageCover){
        doc.imageCover=`${process.env.BASE_URL}/uploads/product/${doc.imageCover}`
    }
    
})


export const productModel=model('product',productSchema)