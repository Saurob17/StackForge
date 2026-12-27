const app=require('./app');
const {PORT}=require('./secret');


app.listen(PORT, () => {
    console.log(`server is running in http://localhost:${PORT}`);
});