import { useFormik } from "formik";
import { toast } from "react-toastify";
import * as Yup from "yup";

export default function Profile() {
  const validationSchema = Yup.object({
    name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .required("Name is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    rePassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm password is required"),
  });

  const formik = useFormik({
    initialValues: {
      name: "Mostafa Ebrahem",
      email: "12m0stafa7@gmail.com",
      password: "",
      rePassword: "",
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Submitted Data:", values);
      toast.success("Profile updated successfully");
    },
  });

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow max-w-2xl mx-auto">
      <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        Profile Settings
      </h3>

      {/* Avatar + Change Photo */}
      <div className="flex items-center gap-6 mb-6">
        <img
          src="https://i.pravatar.cc/100"
          alt="Profile"
          className="w-20 h-20 rounded-full border-4 border-indigo-600 shadow"
        />
        <button
          type="button"
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          Change Photo
        </button>
      </div>

      {/* Form */}
      <form onSubmit={formik.handleSubmit} className="space-y-5">
        {/* Name */}
        <div>
          <label className="block text-gray-600 dark:text-gray-300 mb-1">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full border rounded-lg p-3 
              bg-gray-50 dark:bg-gray-700 
              text-gray-800 dark:text-white 
              border-gray-300 dark:border-gray-600
              focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {formik.touched.name && formik.errors.name && (
            <p className="text-red-500 text-sm mt-1">{formik.errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-600 dark:text-gray-300 mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full border rounded-lg p-3 
              bg-gray-50 dark:bg-gray-700 
              text-gray-800 dark:text-white 
              border-gray-300 dark:border-gray-600
              focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {formik.touched.email && formik.errors.email && (
            <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
          )}
        </div>

        {/* Password + Confirm Password */}
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="block text-gray-600 dark:text-gray-300 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              placeholder="**********"
              onBlur={formik.handleBlur}
              className="w-full border rounded-lg p-3 
                bg-gray-50 dark:bg-gray-700 
                text-gray-800 dark:text-white 
                border-gray-300 dark:border-gray-600
                focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>
          <div>
            <label className="block text-gray-600 dark:text-gray-300 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              name="rePassword"
              value={formik.values.rePassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="**********"
              className="w-full border rounded-lg p-3 
                bg-gray-50 dark:bg-gray-700 
                text-gray-800 dark:text-white 
                border-gray-300 dark:border-gray-600
                focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {formik.touched.rePassword && formik.errors.rePassword && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.rePassword}
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
