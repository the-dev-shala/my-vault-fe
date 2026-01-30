import { useState } from "react";
import { FiFolder, FiPlus } from "react-icons/fi";
import AddFolderModal from "./modals/AddFolderModal";
import { useNavigate } from "react-router-dom";
import { useGetFoldersQuery } from "../services/folderApi";

const FolderList = () => {
  const [openAddFolderModal, setOpenAddFolderModal] = useState(false);
  const { data: foldersData, isLoading } = useGetFoldersQuery();

  const navigate = useNavigate();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className="flex flex-col gap-4">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Folders</h2>

          <button
            onClick={() => setOpenAddFolderModal(true)}
            className="flex items-center gap-2 px-3 py-1.5 
             rounded-full border border-blue-500 
             text-blue-600 text-sm font-medium
             bg-blue-50 active:scale-95 transition"
          >
            <span className="flex items-center justify-center w-5 h-5 text-white bg-blue-500 rounded-full">
              <FiPlus className="text-xs" />
            </span>
            Add New
          </button>
        </div>

        {/* Folder List */}
        <div className="flex flex-col gap-3">
          {foldersData?.folders?.map((folder) => (
            <div
              key={folder?._id}
              className="flex items-center gap-3 p-3 bg-white border rounded-lg shadow-sm border-slate-200 active:bg-slate-50"
              onClick={() => navigate(folder?._id)}
            >
              <FiFolder className="text-xl text-blue-500" />

              <span className="font-medium text-slate-800">{folder?.name}</span>
            </div>
          ))}
        </div>
      </div>

      {openAddFolderModal && (
        <AddFolderModal onClose={() => setOpenAddFolderModal(false)} />
      )}
    </>
  );
};

export default FolderList;
