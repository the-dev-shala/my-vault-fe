/* eslint-disable @typescript-eslint/no-explicit-any */
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { useRegisterMutation } from "../../services/authApi";

const RegisterSchema = Yup.object({
  username: Yup.string().required("Username is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

export default function Register() {
  const navigate = useNavigate();

  const [register] = useRegisterMutation();

  const handleSubmit = (values: any, { setSubmitting }: any) => {
    register({ username: values?.username, password: values?.password })?.then(
      () => {
        setSubmitting(false);
        navigate("/login");
      },
    );
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 bg-slate-50">
      <div className="w-full max-w-sm p-6 bg-white shadow-md rounded-xl">
        <h1 className="mb-6 text-2xl font-bold text-center text-blue-600">
          Register
        </h1>

        <Formik
          initialValues={{
            username: "",
            password: "",
            confirmPassword: "",
          }}
          validationSchema={RegisterSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">
              {/* Username */}
              <div>
                <label className="text-sm font-medium">Username</label>
                <Field
                  name="username"
                  type="text"
                  placeholder="Enter username"
                  className="w-full px-3 py-2 mt-1 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="username"
                  component="p"
                  className="mt-1 text-xs text-red-500"
                />
              </div>

              {/* Password */}
              <div>
                <label className="text-sm font-medium">Password</label>
                <Field
                  name="password"
                  type="password"
                  placeholder="Enter password"
                  className="w-full px-3 py-2 mt-1 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="password"
                  component="p"
                  className="mt-1 text-xs text-red-500"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="text-sm font-medium">Confirm Password</label>
                <Field
                  name="confirmPassword"
                  type="password"
                  placeholder="Re-enter password"
                  className="w-full px-3 py-2 mt-1 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="confirmPassword"
                  component="p"
                  className="mt-1 text-xs text-red-500"
                />
              </div>

              {/* Register Button */}
              <button
                type="submit"
                className="w-full py-2 font-medium text-white transition bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                disabled={isSubmitting}
              >
                Register
              </button>
            </Form>
          )}
        </Formik>

        {/* Login Link */}
        <p className="mt-4 text-sm text-center">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-blue-600">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
