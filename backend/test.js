
const mongoose = require('mongoose');

// const uri = "mongodb://testUser:usermitesh@backend.ysryafk.mongodb.net/?appName=backend"
const uri = "mongodb://user1:userisnice@nature.dqcadra.mongodb.net/insta-posts"
mongoose.connect(uri)
    .then(() => console.log("Connected"))   
    .catch(err => console.error("Error: ", err));
