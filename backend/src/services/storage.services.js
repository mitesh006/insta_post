const Imagekit = require('@imagekit/nodejs');
require(dotenv).config();

const private = process.env.private
const imagekit = new Imagekit({
    publicKey : "public_Xhb+hqcOc+VFZ0KYTbzYahEKEw4=",
    privateKey : private,
    urlEndpoint : "https://ik.imagekit.io/ddnsjkqe2"
})

async function uploadFile(buffer) {

    
    const result = await imagekit.files.upload({
        file : buffer.toString('base64'),
        fileName: "image.jpg"
    });

    return result;

} 

module.exports = uploadFile;