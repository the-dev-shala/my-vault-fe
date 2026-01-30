/* eslint-disable @typescript-eslint/no-explicit-any */
// src/components/tabs/FilesTab.tsx
import { FaFileExcel } from "react-icons/fa6";
import { FiFileText } from "react-icons/fi";

type FileType = "image" | "pdf" | "excel" | "other";

type Props = {
  files?: any[];
};

const getFileType: (file: any) => FileType = (file) => {
  if (file?.fileType.startsWith("image/")) return "image";
  if (file?.fileType === "application/pdf") return "pdf";
  if (
    file?.fileType === "application/vnd.ms-excel" ||
    file?.fileType ===
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  )
    return "excel";
  return "other";
};

const FilesTab = ({ files }: Props) => {
  return (
    <div className="flex flex-col gap-3">
      {files?.map((file) => {
        const fileType = getFileType(file);
        return (
          <div
            key={file._id}
            className="flex items-center gap-3 p-2 bg-white border rounded-lg shadow-sm border-slate-200 active:bg-slate-50"
          >
            {/* IMAGE */}
            {fileType === "image" && (
              <img
                src={file.fileUrl}
                alt={file.title}
                className="object-contain w-10 h-10 border rounded-md border-slate-400"
              />
            )}

            {/* PDF */}
            {fileType === "pdf" && (
              <div className="flex items-center justify-center w-10 h-10 border border-red-400 rounded-md bg-red-50">
                <FiFileText className="text-lg text-red-500" />
              </div>
            )}

            {/* EXCEL */}
            {fileType === "excel" && (
              <div className="flex items-center justify-center w-10 h-10 border border-green-400 rounded-md bg-green-50">
                <FaFileExcel className="text-lg text-green-600" />
              </div>
            )}

            <span className="text-sm font-medium truncate text-slate-800">
              {file.title}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default FilesTab;
