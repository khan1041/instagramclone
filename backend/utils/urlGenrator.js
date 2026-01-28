


import DataUriParser from "datauri/parser.js";
import path from "path";
// utils/urlGenrator.js (Example of what this file should contain)

const getDataUrl = (file) => {
  const fileBuffer = file.buffer; // The buffer from multer's memory storage
  const mimeType = file.mimetype;
  const base64Data = fileBuffer.toString("base64");
  console.log(base64Data)
  // Returns the format needed by Cloudinary: "data:image/jpeg;base64,..."
  return {
    content: `data:${mimeType};base64,${base64Data}` 
  };
};

export default getDataUrl;















