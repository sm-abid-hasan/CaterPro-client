// Better Auth SERVER configuration (runs only on the server).
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { MongoClient, ObjectId } from "mongodb";

// Re-use one MongoDB connection while developing (hot reload creates many modules).
const globalForMongo = globalThis;
const client =
  globalForMongo._caterproMongo ?? new MongoClient(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017");
if (process.env.NODE_ENV !== "production") globalForMongo._caterproMongo = client;

const db = client.db(process.env.MONGODB_DB || "caterpro");
const baseURL = (process.env.BETTER_AUTH_URL || "http://localhost:3000").replace(/\/+$/, "");

export const auth = betterAuth({
  baseURL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [baseURL],
  database: mongodbAdapter(db),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 64,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    },
  },

  user: {
    additionalFields: {
      // input:false means nobody can send these values from the browser,
      // so a user can never make themselves a manager or admin.
      role: { type: "string", required: false, defaultValue: "customer", input: false },
      isActive: { type: "boolean", required: false, defaultValue: true, input: false },
      phone: { type: "string", required: false },
      address: { type: "string", required: false },
    },
  },

  databaseHooks: {
    session: {
      create: {
        // Deactivated accounts cannot log in.
        before: async (session) => {
          const id = String(session.userId);
          const ids = ObjectId.isValid(id) ? [id, new ObjectId(id)] : [id];
          const user = await db.collection("user").findOne({ _id: { $in: ids } });
          if (user && user.isActive === false) {
            throw new APIError("FORBIDDEN", { message: "Your account has been deactivated. Contact support." });
          }
          return { data: session };
        },
      },
    },
  },

  plugins: [
    // Issues signed JWTs; the Express server verifies them with the public keys at /api/auth/jwks
    jwt({
      jwt: {
        issuer: baseURL,
        audience: baseURL,
        expirationTime: "1h",
        definePayload: ({ user }) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role || "customer",
        }),
      },
    }),
    nextCookies(), // must be the last plugin
  ],
});
