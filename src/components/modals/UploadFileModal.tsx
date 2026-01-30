import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FiUpload, FiX, FiFileText } from "react-icons/fi";
import { FaFileExcel } from "react-icons/fa6";
import { useCreateFileItemMutation } from "../../services/folderApi";

interface UploadFileModalProps {
  onClose: () => void;
  folderId: string;
}

interface FormValues {
  title: string;
  file: File | null;
}

const validationSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  file: Yup.mixed().required("File is required"),
});

const UploadFileModal = ({ onClose, folderId }: UploadFileModalProps) => {
  const [addItem] = useCreateFileItemMutation();

  const initialValues: FormValues = {
    title: "",
    file: null,
  };

  const handleSubmit = (values: FormValues) => {
    const formData = new FormData();
    formData.append("title", values.title);
    formData.append("file", values.file as Blob);
    formData.append("folderId", folderId);
    addItem(formData)?.then((res) => {
      console.log("Uploaded File:", res);
      onClose();
    });
  };

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-x-0 bottom-0 z-50 p-4 bg-white rounded-t-2xl">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">
          Upload File
        </h3>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ setFieldValue, values }) => (
            <Form className="flex flex-col gap-4">
              {/* Title */}
              <div>
                <label className="text-sm text-slate-600">Title</label>
                <Field
                  name="title"
                  placeholder="e.g. Aadhar Card"
                  className="w-full px-3 py-2 mt-1 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="title"
                  component="p"
                  className="mt-1 text-xs text-red-500"
                />
              </div>

              {/* FILE PICKER BOX */}
              <div>
                <label className="text-sm text-slate-600">File</label>

                {!values.file ? (
                  <label
                    htmlFor="fileInput"
                    className="flex flex-col items-center justify-center p-6 mt-2 text-blue-600 border-2 border-blue-400 border-dashed rounded-lg cursor-pointer bg-blue-50"
                  >
                    <FiUpload className="mb-2 text-2xl" />
                    <p className="text-sm font-medium">
                      Tap to upload or drag file here
                    </p>
                    <p className="mt-1 text-xs text-blue-500">
                      Image, PDF, Excel
                    </p>

                    <input
                      id="fileInput"
                      type="file"
                      accept="image/*,application/pdf,.xls,.xlsx"
                      hidden
                      onChange={(e) => {
                        const file = e.currentTarget.files?.[0] || null;
                        setFieldValue("file", file);
                      }}
                    />
                  </label>
                ) : (
                  <div className="relative p-3 mt-2 border rounded-lg bg-slate-50">
                    {/* Remove Button */}
                    <button
                      type="button"
                      onClick={() => setFieldValue("file", null)}
                      className="absolute p-1 text-red-500 bg-red-100 rounded-full -top-4 -right-1"
                    >
                      <FiX size={18} />
                    </button>

                    {/* IMAGE PREVIEW */}
                    {values.file.type.startsWith("image/") && (
                      <img
                        src={URL.createObjectURL(values.file)}
                        alt="preview"
                        className="object-cover w-full h-32 rounded-md"
                      />
                    )}

                    {/* PDF PREVIEW */}
                    {values.file.type === "application/pdf" && (
                      <div className="flex items-center gap-2 text-slate-700">
                        <FiFileText />
                        <span className="text-sm truncate">
                          {values.file.name}
                        </span>
                      </div>
                    )}

                    {/* EXCEL PREVIEW */}
                    {(values.file.name.endsWith(".xls") ||
                      values.file.name.endsWith(".xlsx")) && (
                      <div className="flex items-center gap-2 text-slate-700">
                        <FaFileExcel />
                        <span className="text-sm truncate">
                          {values.file.name}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <ErrorMessage
                  name="file"
                  component="p"
                  className="mt-1 text-xs text-red-500"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2 border rounded-lg border-slate-300"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 py-2 text-white bg-blue-500 rounded-lg"
                >
                  Upload
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </>
  );
};

export default UploadFileModal;
