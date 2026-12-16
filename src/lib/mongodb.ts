
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is not defined");
}

const client = new MongoClient(uri);

const clientPromise = client.connect();

const db = (await clientPromise).db(
  process.env.MONGODB_DB_NAME
);

export { client, db };
