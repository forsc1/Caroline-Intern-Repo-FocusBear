import { useFormik } from "formik";
import * as Yup from "yup";

export default function ProfileForm() {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: ""
    },

    validationSchema: Yup.object({
      name: Yup.string()
        .trim()
        .required("Name is required"),

      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required")
    }),

    onSubmit: (values, helpers) => {
      helpers.resetForm();
      helpers.setStatus("Form submitted successfully!");
    }
  });

  return (
    <form
      onSubmit={formik.handleSubmit}
      noValidate
      className="w-full max-w-md space-y-4 rounded-xl bg-white p-6 shadow-md"
    >
      <h2 className="text-2xl font-bold text-amber-950">
        Profile Form
      </h2>

      <div>
        <label htmlFor="name">Name</label>

        <input
          id="name"
          type="text"
          {...formik.getFieldProps("name")}
          className="w-full rounded border border-stone-300 p-2"
        />

        {formik.touched.name && formik.errors.name && (
          <p className="text-sm text-red-600">
            {formik.errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email">Email</label>

        <input
          id="email"
          type="email"
          {...formik.getFieldProps("email")}
          className="w-full rounded border border-stone-300 p-2"
        />

        {formik.touched.email && formik.errors.email && (
          <p className="text-sm text-red-600">
            {formik.errors.email}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-orange-600 p-2 text-white hover:bg-orange-700"
      >
        Submit
      </button>

      {formik.status && (
        <p role="status" className="text-green-700">
          {formik.status}
        </p>
      )}
    </form>
  );
}