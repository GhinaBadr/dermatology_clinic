import axios from "axios";

export const api = axios.create({
  baseURL: "https://sauncier-unsinful-shantell.ngrok-free.dev",
  headers: {
    "Content-Type": "application/json",
  },
});