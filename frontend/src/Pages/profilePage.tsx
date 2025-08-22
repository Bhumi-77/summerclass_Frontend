import { useEffect } from "react";
import { useForm } from "react-hook-form";
import avatar from "../assets/bg.jpeg"; // your background image

function ProfilePage() {
  const defaultValues = {
    name: "",
    bio: "",
    email: "",
    skills: "React,Node",
    config: {
      mode: "view",
    },
  };

  const methods = useForm({ defaultValues });
  const { watch, reset, setValue, register } = methods;

  useEffect(() => {
    // backend api call
    const backendResponse = {
      name: "Bishal",
      bio: "this is my bio",
      email: "email@gmail.com",
      skills: "React,Node",
      config: {
        mode: "view",
      },
    };
    reset(backendResponse);
  }, [reset]);

  const data = watch();

  const OnClickEdit = () => {
    setValue("config.mode", "edit");
  };

  const GoBackButton = () => {
    setValue("config.mode", "view");
  };

  return (
    <div className="relative min-h-screen">
      {/* Background Image */}
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <img
          src={avatar}
          alt="Background"
          className="w-full h-full object-cover"
        />
        {/* Optional overlay for readability */}
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-30" />
      </div>

      {/* Page Content */}
      <div className="relative z-10 p-6 text-white">
        <div>
          <h1 className="text-3xl mb-4">Profile Page</h1>
          {data?.config?.mode === "view" && (
            <button
              onClick={OnClickEdit}
              className="bg-yellow-500 text-black px-4 py-1 rounded mb-4"
            >
              Edit Profile
            </button>
          )}
        </div>

        {data?.config?.mode === "view" && (
          <div className="space-y-2">
            <p>Name: {data?.name}</p>
            <p>Email: {data?.email}</p>
            <p>Bio: {data?.bio}</p>
            <p>Skills: {data?.skills}</p>
          </div>
        )}

        {data?.config?.mode === "edit" && (
          <div className="flex flex-col w-64 space-y-2">
            <input {...register("name")} placeholder="Name" className="p-1 rounded" />
            <input {...register("email")} placeholder="Email" className="p-1 rounded" />
            <textarea {...register("bio")} placeholder="Bio" className="p-1 rounded" />
            <input {...register("skills")} placeholder="Skills" className="p-1 rounded" />
            <div className="flex space-x-2">
              <button onClick={GoBackButton} className="bg-gray-500 text-white px-2 py-1 rounded">
                Go Back
              </button>
              <button className="bg-green-500 text-white px-2 py-1 rounded">Update</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfilePage;
