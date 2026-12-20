
import React, { useState, useEffect } from "react";

const App = () => {

  // Form States
  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [Phone, setPhone] = useState("");
  const [Password, setPassword] = useState("");

  // User Data
  const [Data, setData] = useState(() => {
    return JSON.parse(localStorage.getItem("local") || "[]");
  });

  // Edit ID
  const [EditId, setEditId] = useState(null);

  // LocalStorage
  useEffect(() => {
    localStorage.setItem("local", JSON.stringify(Data));
  }, [Data]);

  // Reset Form
  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setEditId(null);
  };

  // Create and Update
  const submit = (e) => {
    e.preventDefault();

    if (!Name.trim() || !Email.trim() || !Phone.trim() || !Password) {
      alert("Please fill all fields");
      return;
    }

    if (!/^\d{10}$/.test(Phone)) {
      alert("Enter a valid 10 digit phone number");
      return;
    }

    if (EditId !== null) {

      const updatedData = Data.map((item) => {
        if (item.id === EditId) {
          return {
            ...item,
            Name,
            Email,
            Phone,
            Password
          };
        }

        return item;
      });

      setData(updatedData);

    } else {

      const newUser = {
        id: Date.now().toString(),
        Name,
        Email,
        Phone,
        Password
      };

      setData([...Data, newUser]);
    }

    resetForm();
  };

  // Edit User
  const editUser = (item) => {
    setName(item.Name);
    setEmail(item.Email);
    setPhone(item.Phone);
    setPassword(item.Password);
    setEditId(item.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Delete User
  const deleteUser = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (confirmDelete) {
      setData(Data.filter((item) => item.id !== id));

      if (EditId === id) {
        resetForm();
      }
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-10">

      {/* Header */}

      <div className="max-w-6xl mx-auto mb-10">

        <h1 className="text-3xl font-bold text-gray-800">
          User Management
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your users in one place.
        </p>

      </div>


      {/* Form Section */}

      <div className="flex justify-center mb-12">

        <form
          onSubmit={submit}
          className="w-full max-w-lg bg-white p-6 sm:p-8 rounded-2xl shadow-lg space-y-5"
        >

          <div className="text-center mb-6">

            <h2 className="text-2xl font-bold text-gray-800">
              Create Account
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Enter your details below
            </p>

          </div>


          {/* Name */}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>

            <input
              type="text"
              value={Name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full p-3 border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>


          {/* Email */}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={Email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full p-3 border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>


          {/* Phone */}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Phone Number
            </label>

            <input
              type="tel"
              value={Phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              className="w-full p-3 border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>


          {/* Password */}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              value={Password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full p-3 border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>


          {/* Submit */}

          <button
            type="submit"
            className="w-full p-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 shadow-md active:scale-95 transition"
          >
            Create Account
          </button>

          {EditId !== null && (

            <button
              type="button"
              onClick={resetForm}
              className="w-full p-3 bg-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-300"
            >
              Cancel Editing
            </button>

          )}

        </form>

      </div>


      {/* User Cards Section */}

      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-8">

          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Registered Users
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              All registered user information
            </p>
          </div>

          <div className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold">
            Total Users: {Data.length}
          </div>

        </div>


        {/* Cards Grid */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {Data.map((item, index) => (

            <div
              key={item.id}
              className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 hover:shadow-xl transition"
            >

              {/* User Profile */}

              <div className="flex items-center gap-4 mb-5">

                <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-2xl font-bold">
                  {item.Name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    {item.Name}
                  </h3>

                  <p className="text-sm text-gray-400">
                    User #{index + 1}
                  </p>
                </div>

              </div>


              {/* User Details */}

              <div className="space-y-4 border-t border-gray-100 pt-4">

                <div>
                  <p className="text-xs font-semibold text-gray-400 mb-1">
                    EMAIL ADDRESS
                  </p>

                  <p className="text-sm text-gray-700 break-all">
                    {item.Email}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-400 mb-1">
                    PHONE NUMBER
                  </p>

                  <p className="text-sm text-gray-700">
                    {item.Phone}
                  </p>
                </div>

              </div>


              {/* Action Buttons */}

              <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">

                <button
                  type="button"
                  onClick={() => editUser(item)}
                  className="flex-1 p-2.5 bg-blue-50 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => deleteUser(item.id)}
                  className="flex-1 p-2.5 bg-red-50 text-red-600 font-semibold rounded-lg hover:bg-red-600 hover:text-white transition"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>


        {/* Empty State */}

        {Data.length === 0 && (

          <div className="bg-white p-12 rounded-2xl shadow-sm text-center">

            <h3 className="text-xl font-bold text-gray-700">
              No Users Found
            </h3>

            <p className="text-gray-400 mt-2">
              Create your first account to see user cards.
            </p>

          </div>

        )}

      </div>

    </div>
  );
};

export default App;
