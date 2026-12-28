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

    <div className="min-h-screen bg-slate-100 px-4 py-10 sm:px-8">

      {/* Header */}

      <div className="max-w-6xl mx-auto mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-800">
          User Management
        </h1>

        <p className="text-slate-500 mt-2">
          Manage your users in one place.
        </p>
      </div>

      {/* Form Section */}

      <div className="max-w-xl mx-auto mb-16">

        <form
          onSubmit={submit}
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200 space-y-5"
        >

          <div className="mb-7">
            <h2 className="text-2xl font-bold text-slate-800">
              Create Account
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Enter your details below
            </p>
          </div>

          {/* Name */}

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Full Name
            </label>

            <input
              type="text"
              value={Name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
            />
          </div>

          {/* Email */}

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={Email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
            />
          </div>

          {/* Phone */}

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Phone Number
            </label>

            <input
              type="tel"
              value={Phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
            />
          </div>

          {/* Password */}

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Password
            </label>

            <input
              type="password"
              value={Password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
            />
          </div>

          {/* Submit */}

          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 active:scale-95 transition shadow-md"
          >
            Create Account
          </button>

          {EditId !== null && (

            <button
              type="button"
              onClick={resetForm}
              className="w-full py-3 bg-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-300 transition"
            >
              Cancel Editing
            </button>

          )}

        </form>
      </div>

      {/* User Cards Section */}

      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">

          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Registered Users
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              All registered user information
            </p>
          </div>

          <div className="px-5 py-2 bg-indigo-100 text-indigo-700 rounded-full font-semibold">
            Total Users: {Data.length}
          </div>

        </div>

        {/* Cards Grid */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {Data.map((item, index) => (

            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 overflow-hidden"
            >

              <div className="p-6">

                {/* User Profile */}

                <div className="flex items-center gap-4 mb-6">

                  <div className="w-14 h-14 shrink-0 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-2xl font-bold">
                    {item.Name.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-slate-800 truncate">
                      {item.Name}
                    </h3>

                    <p className="text-sm text-slate-400">
                      User #{index + 1}
                    </p>
                  </div>

                </div>

                {/* User Details */}

                <div className="space-y-4 border-t border-slate-100 pt-5">

                  <div>
                    <p className="text-xs font-bold tracking-wider text-slate-400 mb-1">
                      EMAIL ADDRESS
                    </p>

                    <p className="text-sm text-slate-700 break-all">
                      {item.Email}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold tracking-wider text-slate-400 mb-1">
                      PHONE NUMBER
                    </p>

                    <p className="text-sm text-slate-700">
                      {item.Phone}
                    </p>
                  </div>

                </div>

              </div>

              {/* Action Buttons */}

              <div className="flex gap-3 p-5 bg-slate-50 border-t border-slate-100">

                <button
                  type="button"
                  onClick={() => editUser(item)}
                  className="flex-1 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 active:scale-95 transition"
                >
                  Update
                </button>

                <button
                  type="button"
                  onClick={() => deleteUser(item.id)}
                  className="flex-1 py-2.5 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 active:scale-95 transition"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        
        {/* Form Section */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-5">Add User</h2>
          
          <form className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-gray-600 mb-1"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Enter full name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-600 mb-1"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter email address"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-semibold text-gray-600 mb-1"
              >
                Phone No
              </label>
              <input
                type="tel"
                id="phone"
                placeholder="Enter phone number"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-gray-600 mb-1"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                placeholder="Enter password"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Card Section */}
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-5">User Card</h2>
          
          <div className="bg-white p-5 rounded-xl shadow-md border-l-4 border-blue-600">
            <div className="space-y-2 mb-5 text-sm text-gray-700">
              <p>
                <span className="font-semibold text-gray-900">Name:</span> John Doe
              </p>
              <p>
                <span className="font-semibold text-gray-900">Email:</span> john.doe@example.com
              </p>
              <p>
                <span className="font-semibold text-gray-900">Phone No:</span> +91 9876543210
              </p>
              <p>
                <span className="font-semibold text-gray-900">Password:</span> ••••••••
              </p>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                className="flex-1 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors cursor-pointer"
              >
                Update
              </button>
              <button
                type="button"
                className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );


export default App;
         