import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddTrek from "./pages/AddTrek";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import TrekDetails from "./pages/TrekDetails";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import EditTrek from "./pages/EditTrek";
import ManageTreks from "./pages/ManageTreks";
function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route
  path="/admin"
  element={<AdminLogin />}
/>
<Route
  path="/admin/manage-treks"
  element={<ManageTreks />}
/>
<Route
    path="/admin/edit-trek/:id"
    element={<EditTrek />}
/>
<Route
  path="/admin/dashboard"
  element={<AdminDashboard />}
/>
<Route
  path="/admin/add-trek"
  element={<AddTrek />}
/>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/home"
          element={<Home />}
        />

        <Route
          path="/trek/:id"
          element={<TrekDetails />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;