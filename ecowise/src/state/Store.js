import { configureStore } from "@reduxjs/toolkit";
import menuReducer from "./reducer/menu.js";
import authReducer from "./reducer/auth.js";
import scansReducer from "./reducer/scans.js";

const Store = configureStore({
  reducer: {
    menu: menuReducer,
    auth: authReducer,
    scans: scansReducer,
  },
});

export default Store;
