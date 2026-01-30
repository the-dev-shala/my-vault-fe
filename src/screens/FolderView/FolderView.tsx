/* eslint-disable @typescript-eslint/no-explicit-any */
// src/pages/FolderView.tsx
import { useState } from "react";
import { FiLink, FiEdit3, FiPlus } from "react-icons/fi";
import FilesTab from "./FilesTab";
import UploadFileModal from "../../components/modals/UploadFileModal";
import { useParams } from "react-router-dom";
import { useGetFolderByFolderIdQuery } from "../../services/folderApi";

type TabType = "files" | "links" | "notes";

interface Item {
  id: string;
  title: string;
}

const links: Item[] = [{ id: "3", title: "Google Drive Backup" }];

const notes: Item[] = [{ id: "4", title: "Bank Account Details" }];

const FolderView = () => {
  const [activeTab, setActiveTab] = useState<TabType>("files");
  const [openUploadFileModal, setOpenUploadFileModal] = useState(false);
  const { folderId = "" } = useParams();

  const { data: folderContent, isLoading } =
    useGetFolderByFolderIdQuery(folderId);

  console.log(folderContent);

  const renderContent = () => {
    if (activeTab === "files") {
      return (
        <FilesTab
          files={folderContent?.data?.items?.filter?.(
            (file: any) => file?.type === "FILE",
          )}
        />
      );
    }

    if (activeTab === "links") {
      return links.map((l) => (
        <div
          key={l.id}
          className="flex items-center gap-3 p-3 bg-white border rounded-lg shadow-sm border-slate-200"
        >
          <FiLink className="text-lg text-green-500" />
          <span className="text-sm font-medium text-slate-800">{l.title}</span>
        </div>
      ));
    }

    return notes.map((n) => (
      <div
        key={n.id}
        className="flex items-center gap-3 p-3 bg-white border rounded-lg shadow-sm border-slate-200"
      >
        <FiEdit3 className="text-lg text-purple-500" />
        <span className="text-sm font-medium text-slate-800">{n.title}</span>
      </div>
    ));
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className="relative min-h-full pb-24">
        {/* Folder Name */}
        <h2 className="mb-2 font-semibold text-md text-slate-800">
          {folderContent?.data?.folder?.name}
        </h2>

        {/* Tabs */}
        <div className="flex p-1 mb-4 rounded-lg bg-slate-100">
          {(["files", "links", "notes"] as TabType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-1.5 text-sm font-medium rounded-md transition
              ${
                activeTab === tab
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex flex-col gap-3">{renderContent()}</div>

        {/* Floating Add Button */}
        <button
          onClick={() => setOpenUploadFileModal(true)}
          className="fixed flex items-center justify-center text-white transition bg-blue-500 rounded-full shadow-lg bottom-6 right-6 h-14 w-14 active:scale-95"
        >
          <FiPlus className="text-2xl" />
        </button>
      </div>

      {openUploadFileModal && (
        <UploadFileModal
          onClose={() => setOpenUploadFileModal(false)}
          folderId={folderId}
        />
      )}
    </>
  );
};

export default FolderView;
