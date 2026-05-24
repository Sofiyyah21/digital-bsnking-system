import axios from "axios";

export const nibssApi = axios.create({
  baseURL: process.env.NIBSS_BASE_URL,
  headers: {
    apiKey: process.env.NIBSS_CLIENT_ID,
    apiSecret: process.env.NIBSS_CLIENT_SECRET,
  },
});

export default nibssApi;