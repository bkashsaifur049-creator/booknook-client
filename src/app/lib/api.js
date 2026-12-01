import { authClient } from "./auth-client";

export const API = process.env.NEXT_PUBLIC_API_URL;

// JWT সহ রিকোয়েস্ট (private API এর জন্য)
export async function authFetch(path, options = {}) {
  const { data } = await authClient.token();
  return fetch(`${API}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${data?.token}`,
      ...options.headers,
    },
  });
}

export async function uploadImage(file) {
  const fd = new FormData();
  fd.append("image", file);
  const res = await fetch(
    `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`,
    { method: "POST", body: fd }
  );
  const json = await res.json();
  if (!json.success) throw new Error("Image upload failed");
  return json.data.url;
}