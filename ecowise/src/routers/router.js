import { createBrowserRouter } from "react-router";
import App from "../App.jsx";
import Form from "../auth/Form.jsx";
import Main from "../layout/about-app/main.jsx";
import Registor from "../auth/register.jsx";
import PageNotFound from "../components/Error/Page404.jsx";
import DashBoard from "../layout/Core-app/Dashboard.jsx";
import Detection from "../layout/Core-app/Detection.jsx";
import HistoryPage from "../layout/Core-app/History.jsx";
import MainPage from "../layout/Core-app/Mainpage.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [{ index: true, Component: Main }],
  },
  { path: "auth", Component: Form },
  { path: "registor", Component: Registor },

  {
    path: "app",
    Component: MainPage,
    children: [
      { path:"dashboard", Component: DashBoard },
      { path: "detection", Component: Detection },
      { path: "history", Component: HistoryPage },
      { path: "profile", Component: Detection },
    ],
  },

  { path: "*", Component: PageNotFound },
]);

export default router;
