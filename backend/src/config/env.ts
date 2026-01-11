import "dotenv/config";

export const env = {
  PORT: process.env.PORT || 3000,
  DB: {
    HOST: process.env.DB_HOST,
    PORT: process.env.DB_PORT,
    USER: process.env.DB_USER,
    PASS: process.env.DB_PASSWORD,
    NAME: process.env.DB_NAME,
  },
};
