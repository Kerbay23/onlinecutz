import dotenv from 'dotenv';

dotenv.config();

export const {
  PORT = 5000,
  CLIENT_URL = 'http://localhost:3000',
  MONGO_URI = 'mongodb://localhost:27017/onlinecuts',
  JWT_SECRET = 'change_me',
  JWT_EXPIRES_IN = '7d',
  REFRESH_TOKEN_SECRET = 'change_me_refresh',
  REFRESH_TOKEN_EXPIRES_IN = '30d',
  CLOUDINARY_CLOUD_NAME = '',
  CLOUDINARY_API_KEY = '',
  CLOUDINARY_API_SECRET = '',
  GEMINI_API_KEY = '',
} = process.env;

export const isProd = process.env.NODE_ENV === 'production';

