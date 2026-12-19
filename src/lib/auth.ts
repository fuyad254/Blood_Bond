import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

import { db } from "@/lib/mongodb";

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    modelName: "user",
    additionalFields: {
      avatar: {
        type: "string",
        required: false,
        defaultValue: "",
        input: true,
      },
      bloodGroup: {
        type: "string",
        required: true,
        input: true,
      },
      district: {
        type: "string",
        required: true,
        input: true,
      },
      upazila: {
        type: "string",
        required: true,
        input: true,
      },
      role: {
        type: "string",
        required: false,
        defaultValue: "donor",
        input: false,
      },
      status: {
        type: "string",
        required: false,
        defaultValue: "active",
        input: false,
      },
    },
  },
});
