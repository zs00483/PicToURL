require('dotenv').config();
const express = require('express');
const cloudinary = require('cloudinary').v2;
const cors = require('cors');

const app = express();
app.use(cors()); 
// We don't need express.json() anymore since we removed the delete POST requests
const port = 3000;

// Configure Cloudinary with your credentials from .env
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// --- This is now the ONLY endpoint ---
app.get('/api/sign-upload', (req, res) => {
    const timestamp = Math.round((new Date).getTime() / 1000);
    const signature = cloudinary.utils.api_sign_request({
            timestamp: timestamp
        },
        process.env.CLOUDINARY_API_SECRET
    );
    res.json({ timestamp, signature });
});

app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
});