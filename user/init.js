const BASE_URL = "https://api.lmlm.io";
const API_KEY = "YOUR_API_KEY";

async function apiGet(path, params = {}) {
  const url = new URL(BASE_URL + path);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString(), {
    headers: { "Authorization": `Bearer ${API_KEY}` },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()).body;
}

async function getUserId(username) {
  const data = await apiGet("/id", { username });
  return data.user_id;
}

async function getProfile(username) {
  return apiGet("/profile2", { username });
}

async function getAllPosts(userId, count = 12) {
  let posts = [], maxId = null;
  do {
    const params = { id: userId, count };
    if (maxId) params.max_id = maxId;
    const data = await apiGet("/user-feeds", params);
    posts = posts.concat(data.items ?? []);
    maxId = data.more_available ? data.next_max_id : null;
  } while (maxId);
  return posts;
}

(async () => {
  const uid = await getUserId("username123");
  console.log("User ID:", uid);
  const profile = await getProfile("username123");
  console.log("Followers:", profile.follower_count);
})();
