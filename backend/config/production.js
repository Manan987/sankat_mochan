// Production Configuration - Use environment variables for sensitive values
// Copy .env.example and fill in your actual credentials

module.exports = {
    // Server Configuration
    PORT: process.env.PORT || 7003,
    NODE_ENV: 'production',

    // Frontend Origins
    ADMIN_ORIGIN: process.env.ADMIN_ORIGIN || 'http://66.94.120.78:7002',
    USER_ORIGIN: process.env.USER_ORIGIN || 'http://66.94.120.78:7001',

    // Backend URL
    BACKEND_URL: process.env.BACKEND_URL || 'http://66.94.120.78:7003',

    // Database
    MONGO_URI: process.env.MONGO_URI,

    // Security
    JWT_SECRET: process.env.JWT_SECRET,

    // AWS S3 Configuration
    AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID,
    AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY,
    AWS_REGION: process.env.AWS_REGION || 'eu-north-1',
    AWS_BUCKET_NAME: process.env.AWS_BUCKET_NAME,

    // Email Service
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',

    // ML Service
    ML_SERVICE_URL: process.env.ML_SERVICE_URL || 'http://ml-service:7004'
};
