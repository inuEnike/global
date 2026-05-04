import axios from "axios";

const URI = "https://globalserver-5cva.onrender.com/";
// const URI = "https://universalexpresslogistics.onrender.com/";
// const URI = "http://127.0.0.1:2005/";

export const Base = axios.create({
  baseURL: `${URI}`,
});
