import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const client = new MongoClient(process.env.AUTH_DB_URI);
const db = client.db(process.env.USER_DB);

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  database: mongodbAdapter(db, {
    client,
  }),
  user:{
    additionalFields:{
      role:{
        defaultValue:"user"
      }
    },
    deleteUser: {
      enabled: true,
    },
  },
  session:{
    cookieCache:{
      enabled: true,
      strategy:"jwt",
      maxAge: 7 * 24 * 60 * 60
    }
  },
  plugins:[
    jwt()
  ],
  socialProviders: {
        google: { 
            clientId: process.env.GOOGLE_CLIENT_ID, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET, 
        }, 
    },
});
