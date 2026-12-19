import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is not set in environment variables.");
}

declare global {
  var _mongoClient: MongoClient | undefined;
}

export const mongoClient = global._mongoClient ?? new MongoClient(uri);

if (process.env.NODE_ENV !== "production") {
  global._mongoClient = mongoClient;
}

// Initiate connection (MongoDB driver buffers operations until connected).
void mongoClient.connect().catch((error) => {
  console.error("MongoDB connection error:", error);
});

export const db = mongoClient.db("blood_bond");

