import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import TestLayout from "./layouts/TestLayout";

import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Test from "./pages/Test";

import NotFound from "./components/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* LOGIN */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* CÁC TRANG CẦN ĐĂNG NHẬP */}

        <Route element={<ProtectedRoute />}>

          {/* MAIN */}

          <Route element={<MainLayout />}>

            <Route
              path="/profile"
              element={<Profile />}
            />

          </Route>


          {/* TEST */}

          <Route element={<TestLayout />}>

            <Route
              path="/test"
              element={<Test />}
            />

          </Route>

        </Route>


        {/* ROOT */}

        <Route
          path="/"
          element={
            <Navigate
              to="/profile"
              replace
            />
          }
        />


        {/* 404 */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

    </BrowserRouter>

  );
}