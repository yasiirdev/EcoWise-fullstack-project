import { createBrowserRouter, redirect } from "react-router";
import App from "../App.jsx";
import Form from "../auth/Form.jsx";
import Main from "../layout/about-app/main.jsx";
import PageNotFound from "../components/Error/Page404.jsx";
import PageLoader from "../components/appComponents/pageLoader.jsx";
import DashBoard from "../layout/Core-app/Dashboard.jsx";
import Detection from "../layout/Core-app/Detection.jsx";
import HistoryPage from "../layout/Core-app/History.jsx";
import MainPage from "../layout/Core-app/Mainpage.jsx";
import Profile from "../layout/Core-app/Profile.jsx";
import Store from "../state/Store.js";
import { clearAuthError, fetchCurrentUser } from "../state/reducer/auth.js";
import { setMode } from "../state/reducer/menu.js";
import { getToken } from "../lib/api.js";

// Makes sure the user from the stored token is loaded; returns true if logged in
async function loadUser() {
  if (!getToken()) return false;
  if (Store.getState().auth.user) return true;
  try {
    await Store.dispatch(fetchCurrentUser()).unwrap();
    return true;
  } catch {
    return false;
  }
}

async function requireAuth() {
  return (await loadUser()) ? null : redirect("/auth");
}

async function redirectIfLoggedIn() {
  if (await loadUser()) return redirect("/app/dashboard");
  // Don't show a stale "expired token" message on the login form
  Store.dispatch(clearAuthError());
  return null;
}

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    HydrateFallback: PageLoader,
    children: [{ index: true, Component: Main }],
  },
  {
    path: "auth",
    Component: Form,
    loader: redirectIfLoggedIn,
    HydrateFallback: PageLoader,
  },
  {
    path: "register",
    loader: () => {
      Store.dispatch(setMode("signup"));
      return redirect("/auth");
    },
  },

  {
    path: "app",
    Component: MainPage,
    loader: requireAuth,
    HydrateFallback: PageLoader,
    children: [
      { index: true, loader: () => redirect("/app/dashboard") },
      { path: "dashboard", Component: DashBoard },
      { path: "detection", Component: Detection },
      { path: "history", Component: HistoryPage },
      { path: "profile", Component: Profile },
    ],
  },

  { path: "*", Component: PageNotFound },
]);

export default router;
