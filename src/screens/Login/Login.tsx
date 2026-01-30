/* eslint-disable @typescript-eslint/no-explicit-any */
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { useLoginMutation } from "../../services/authApi";
import { useAppDispatch } from "../../hooks/redux";
import { setCredentials } from "../../app/authSlice";

const LoginSchema = Yup.object({
  username: Yup.string().required("Username is required"),
  password: Yup.string().required("Password is required"),
});

export default function Login() {
  const [login] = useLoginMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (values: any, { setSubmitting }: any) => {
    login(values)?.then((res: any) => {
      setSubmitting(false);
      dispatch(setCredentials(res?.data));
      console.log("Logged in successfully:", res);
      navigate("/folders");
    });
  };
  return (
    <div className="flex items-center justify-center min-h-screen px-4 bg-slate-50">
      <div className="w-full max-w-sm p-6 bg-white shadow-md rounded-xl">
        <h1 className="mb-6 text-2xl font-bold text-center text-blue-600">
          Login
        </h1>

        <Formik
          initialValues={{ username: "", password: "" }}
          validationSchema={LoginSchema}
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

              {/* Login Button */}
              <button
                type="submit"
                className="w-full py-2 font-medium text-white transition bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                disabled={isSubmitting}
              >
                Login
              </button>
            </Form>
          )}
        </Formik>

        {/* Register Link */}
        <p className="mt-4 text-sm text-center">
          Don’t have an account?{" "}
          <Link to="/register" className="font-medium text-blue-600">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
