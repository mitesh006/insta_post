const app = require('./src/app');
const connectDB = require('./src/db/db');


connectDB();
 

app.listen(5500, () => {
    console.log("server running on port 5500!");
})