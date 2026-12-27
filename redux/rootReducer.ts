import { combineReducers } from "redux";
import authSlice from "./slices/authSlice";
import briefSlice from "./slices/briefSlice";
import stockSlice from "./slices/stockSlice";

const rootReducer = combineReducers({
  auth: authSlice,
  stocks: stockSlice,
  brief: briefSlice,
});

export default rootReducer;
