import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Register from "../screens/Register/Register";
import Login from "../screens/Login/Login";
import FolderView from "../screens/FolderView/FolderView";
import AppLayout from "../AppLayout/AppLayout";
import FolderList from "../components/FolderList";

const PageRoutes = () => {
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      <Route element={<AppLayout />}>
        <Route element={<ProtectedRoute />}>
          <Route path="/folders" element={<FolderList />} />
          <Route path="/folders/:folderId" element={<FolderView />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default PageRoutes;
