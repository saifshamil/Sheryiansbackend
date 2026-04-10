// npm run dev
import express from 'express'
const app = express()

app.use(express.json());
app.use(express.urlencoded({extended:true}));




app.get('/', (req, res) => {
  res.send('Hello dunya')
})

app.get('/about', (req, res,next) => {
 return next(new Error('Something went wrong haha'))
})

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})


app.listen(3000, () => {  
  console.log('server running')
})