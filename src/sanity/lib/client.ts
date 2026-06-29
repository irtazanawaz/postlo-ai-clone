import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

// Public client — for all published content (no token)
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  stega: false,
});

// Server-only client — reads draft content (never expose to browser)
export const serverClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token: process.env.SANITY_API_READ_TOKEN,
  stega: false,
});
