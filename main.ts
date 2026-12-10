import { readFileSync } from "node:fs";
const data = JSON.parse(readFileSync("/bot/POSTS.json", "utf8"));
console.log(data.posts.length);
