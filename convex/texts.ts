import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const myMutation = mutation({
  // Validators for arguments.
  args: {
    text: v.string(),
  },

  // Function implementation.
  handler: async (ctx, args) => {
    // Insert or modify documents in the database here.
    // Mutations can also read from the database like queries.
    // See https://docs.convex.dev/database/writing-data.
    const message = { text: args.text };
    const id = await ctx.db.insert("texts", message);

    // Optionally, return a value from your mutation.
    return await ctx.db.get(id);
  },
});

export const getTexts = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("texts").collect();
  },
});