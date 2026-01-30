// src/components/ProfileMenu.tsx
import { FiUser, FiLogOut } from "react-icons/fi";

interface ProfileMenuProps {
  onClose: () => void;
  onProfile: () => void;
  onLogout: () => void;
}

const ProfileMenu = ({ onClose, onProfile, onLogout }: ProfileMenuProps) => {
  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 z-20" onClick={onClose} />

      {/* Menu */}
      <div className="absolute z-30 w-40 overflow-hidden bg-white border rounded-lg shadow-lg right-4 top-14 border-slate-200">
        <button
          onClick={onProfile}
          className="flex items-center w-full gap-2 px-4 py-2 text-slate-800 hover:bg-slate-100"
        >
          <FiUser />
          Profile
        </button>

        <button
          onClick={onLogout}
          className="flex items-center w-full gap-2 px-4 py-2 text-red-600 hover:bg-red-50"
        >
          <FiLogOut />
          Logout
        </button>
      </div>
    </>
  );
};

export default ProfileMenu;
