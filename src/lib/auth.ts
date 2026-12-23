import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins"

const client = new MongoClient(`mongodb://${process.env.MONGO_DB_USERNAME}:${process.env.MONGO_DB_PASSWORD}@ac-dqhvld3-shard-00-00.bt9b9yg.mongodb.net:27017,ac-dqhvld3-shard-00-01.bt9b9yg.mongodb.net:27017,ac-dqhvld3-shard-00-02.bt9b9yg.mongodb.net:27017/?ssl=true&replicaSet=atlas-14bbbk-shard-0&authSource=admin`);
const db = client.db("red-thread");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: "donor",
        input: false,
      },
      status: {
        type: "string",
        defaultValue: "active",
        input: false,
      },
      bloodGroup: {
        type: "string",
        required: false,
      },
      district: {
        type: "string",
        required: false,
      },
      upazila: {
        type: "string",
        required: false,
      },
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
      plugins: [
        jwt(),
    ]
});

export type Session = typeof auth.$Infer.Session;
