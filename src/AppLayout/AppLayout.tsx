// src/layouts/AppLayout.tsx
import { Outlet, useNavigate } from "react-router-dom";
import { FiUser } from "react-icons/fi";
import { useState } from "react";
import ProfileMenu from "../components/ProfileMenu";
import { logout } from "../app/authSlice";
import { useAppDispatch } from "../hooks/redux";

const AppLayout = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    setOpen(false);
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="relative flex flex-col h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center justify-between px-4 text-white bg-indigo-900 h-14">
        <h1 className="text-lg font-semibold">My Vault</h1>

        <button
          onClick={() => setOpen((prev) => !prev)}
          className="flex items-center justify-center transition rounded-full h-9 w-9 bg-white/10 active:scale-95"
        >
          <FiUser className="text-xl" />
        </button>
      </header>

      {/* Profile Popup */}
      {open && (
        <ProfileMenu
          onClose={() => setOpen(false)}
          onProfile={() => {
            setOpen(false);
            navigate("/profile");
          }}
          onLogout={handleLogout}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 overflow-y-auto text-slate-900">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
