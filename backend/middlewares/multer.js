
// Current backend uploadFile.js (Needs correction)
import multer from "multer";

const storage = multer.memoryStorage();

// **CHANGE "file" to "image"**
const uploadFile = multer({ storage }).single("image"); 

export default uploadFile;