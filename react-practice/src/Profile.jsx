import { useSelector } from "react-redux";
import { selectCount } from "./counterSlice.js";

function Profile() {
  const count = useSelector(selectCount);

  return (
    <div className="mx-auto mt-12 max-w-md rounded-xl bg-white p-8 shadow-md">
      <h1 className="mb-4 text-3xl font-bold text-amber-950">
        My Profile
      </h1>

      <p>Name: Caroline</p>
      <p>Role: Frontend Developer Intern</p>
      <p>Company: Focus Bear</p>

      <p className="mt-4 font-bold">
        Progress: {count}
      </p>

      <p className="text-orange-700">
        {count <= 0
          ? "Ready to get started?"
          : count < 5
          ? "Keep up the good work!"
          : "Excellent progress!"}
      </p>
    </div>
  );
}

export default Profile;