import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import connectDB from './database/dbConnection.js'
import globalErrorHandler from './src/middleWare/globalErrorHandle.js'
import categoryRoute from './src/modules/category/category.route.js'
import productRoute from './src/modules/product/product.route.js'
import orderRouter from './src/modules/order/order.route.js'
import chatRouter from './src/modules/chat/chat.route.js'
const app = express()
const port = 3000

app.use(express.json());
app.use(cors());
app.use('/uploads', express.static('uploads'));

app.use('/categories',categoryRoute)
app.use('/products', productRoute)
app.use('/orders', orderRouter)
app.use('/chat', chatRouter)







connectDB();

app.get('/', (req, res) => res.send('Hello World!'))

app.use(globalErrorHandler);

app.use('unhandledRejection',(err)=>{
    console.log(`error outside express ${err.message}`);

})

app.listen(port, () => console.log(`Example app listening on port ${port}!`))