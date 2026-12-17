import dotenv from 'dotenv';
dotenv.config({path:new URL('../../.env',import.meta.url)});
import mongoose from 'mongoose';
const {default:app}=await import('./app.js');

const port = Number(process.env.PORT || 5000);
try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log(`Connected to MongoDB database: ${mongoose.connection.db.databaseName}`);
  const server = app.listen(port, '0.0.0.0', () => console.log(`Fieldnotes API listening on ${port}`));
  const stop = async () => { server.close(); await mongoose.disconnect(); process.exit(0); };
  process.on('SIGTERM', stop); process.on('SIGINT', stop);
} catch (error) {
  console.error('Could not connect to MongoDB:', error.message);
  process.exit(1);
}
