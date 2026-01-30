import { Formik, Form, Field, ErrorMessage, type FormikHelpers } from "formik";
import * as Yup from "yup";
import { useCreateFolderMutation } from "../../services/folderApi";

interface AddFolderModalProps {
  onClose: () => void;
}

interface FormValues {
  name: string;
}

const validationSchema = Yup.object({
  name: Yup.string()
    .required("Folder name is required")
    .min(3, "Minimum 3 characters"),
});

const AddFolderModal = ({ onClose }: AddFolderModalProps) => {
  const [addFolder] = useCreateFolderMutation();

  const initialValues: FormValues = {
    name: "",
  };

  const handleSubmit = (
    values: FormValues,
    { setSubmitting, resetForm }: FormikHelpers<FormValues>,
  ) => {
    addFolder(values)?.then((res) => {
      resetForm();
      setSubmitting(false);
      console.log("Folder Name:", res);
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
          Add New Folder
        </h3>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="flex flex-col gap-4">
              {/* Folder Name */}
              <div>
                <label className="text-sm text-slate-600">Folder Name</label>
                <Field
                  name="name"
                  placeholder="e.g. Personal Docs"
                  className="w-full px-3 py-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="name"
                  component="p"
                  className="mt-1 text-xs text-red-500"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2 border rounded-lg border-slate-300 text-slate-700"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-2 text-white transition bg-blue-500 rounded-lg active:scale-95 disabled:opacity-50"
                >
                  Create
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </>
  );
};

export default AddFolderModal;
