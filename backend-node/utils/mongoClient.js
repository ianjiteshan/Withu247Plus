import { MongoClient } from "mongodb";

const uri = process.env.MONGO_URI || "mongodb://localhost:27017/withu247-plus";
// const client = new MongoClient(uri);
let clientPromise = Promise.resolve();

if (!global._mongoClientPromise) {
  global._mongoClientPromise = clientPromise;
}

clientPromise = global._mongoClientPromise;

export default clientPromise;
