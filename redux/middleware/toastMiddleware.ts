import { isFulfilled, isRejected, type Middleware } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

type ServerBody = { message?: string } | string | undefined;

// Shows a toast for every finished API call: the server's `message`, or the error.
const toastMiddleware: Middleware = () => (next) => (action) => {
  if (isFulfilled(action)) {
    const body = action.payload as ServerBody;
    if (typeof body === "object" && body.message) toast.success(body.message);
  } else if (isRejected(action)) {
    const body = action.payload as ServerBody;
    const message = typeof body === "string" ? body : body?.message;
    toast.error(message || action.error.message || "An error occurred");
  }
  return next(action);
};

export default toastMiddleware;
