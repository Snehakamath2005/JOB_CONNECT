import React, { useState, useEffect } from "react";

const Popup = () => {
  const [show, setShow] = useState(false);
  const [userType, setUserType] = useState("");

  useEffect(() => {
    // show popup after 2 seconds
    const timer = setTimeout(() => setShow(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-96 text-center animate-fadeIn">
        {!userType && (
          <>
            <h2 className="text-2xl font-bold mb-4">
              Are you a Recruiter or Job Seeker?
            </h2>
            <div className="flex justify-around">
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                onClick={() => setUserType("recruiter")}
              >
                Recruiter
              </button>
              <button
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                onClick={() => setUserType("jobseeker")}
              >
                Job Seeker
              </button>
            </div>
          </>
        )}

        {userType === "recruiter" && (
          <div>
            <h3 className="text-xl font-semibold mb-4">Recruiter Sign In</h3>
            <form className="flex flex-col gap-3">
              <input placeholder="Name" className="border p-2 rounded" />
              <input placeholder="Company Name" className="border p-2 rounded" />
              <input placeholder="Position" className="border p-2 rounded" />
              <input placeholder="Email" type="email" className="border p-2 rounded" />
              <input placeholder="Password" type="password" className="border p-2 rounded" />
              <button className="bg-blue-600 text-white py-2 rounded-lg mt-2">Login / Sign Up</button>
            </form>
            <button onClick={() => setUserType("")} className="text-sm text-gray-500 mt-2">
              Go Back
            </button>
          </div>
        )}

        {userType === "jobseeker" && (
          <div>
            <h3 className="text-xl font-semibold mb-4">Job Seeker Sign In</h3>
            <form className="flex flex-col gap-3">
              <input placeholder="Name" className="border p-2 rounded" />
              <input placeholder="Email" type="email" className="border p-2 rounded" />
              <input placeholder="Password" type="password" className="border p-2 rounded" />
              <input type="file" accept=".pdf" className="border p-2 rounded" />
              <button className="bg-green-600 text-white py-2 rounded-lg mt-2">Login / Sign Up</button>
            </form>
            <button onClick={() => setUserType("")} className="text-sm text-gray-500 mt-2">
              Go Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Popup;
