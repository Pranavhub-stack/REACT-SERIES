import React from 'react'
import { useState } from 'react'

const App = () => {

  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [Phone, setPhone] = useState("");
  const [Password, setPassword] = useState("");

  const [Data, setData] = useState([]);
  

  const submit = (e)=>{
    e.preventDefault();
    // console.log(Name,Email,Phone,Password);
  

  const User = [...Data]

  User.push({
    Name,
    Email,
  Phone,
   Password,
  });
   
  setData(User);

   localStorage.setItem("local",JSON.stringify(User));

   setName("");
   setEmail("");
   setPhone("");
  setPassword("");

  console.log(User);
  


  };


let local2 = JSON.parse(localStorage.getItem("local"));

console.log(local2);





  return (
    <div>
    
<div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">

  <form  onSubmit={submit}

  className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-slate-200 space-y-5">

    <div className="text-center mb-7">
      <h1 className="text-3xl font-bold text-slate-800">
        Create Account
      </h1>
      <p className="text-sm text-slate-500 mt-2">
        Please enter your details below
      </p>
    </div>
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        Full Name
      </label>
      <input onChange={(e)=>  {
        // console.log(e.target.value);
        setName(e.target.value)
      }}
      value={Name}
        type="text"
        placeholder="John Doe"
        className="w-full h-12 px-4 border border-slate-300 rounded-lg bg-white text-slate-800 placeholder-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
      />
    </div>

    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        Email Address
      </label>
      <input onChange = {(e)=>{
        // console.log(e.target.value);
        
        setEmail(e.target.value)
      }}
        value={Email}
        type="email"
        placeholder="john@example.com"
        className="w-full h-12 px-4 border border-slate-300 rounded-lg bg-white text-slate-800 placeholder-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
      />
    </div>


    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        Phone Number
      </label>
      <input onChange={(e)=>{
        // console.log(e.target.value);
        
         setPhone(e.target.value)
      }}
        value={Phone}
        type="tel"
        placeholder="Enter phone number"
        className="w-full h-12 px-4 border border-slate-300 rounded-lg bg-white text-slate-800 placeholder-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
      />
    </div>

    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        Password
      </label>
      <input onChange={(e)=>{
        // console.log(e.target.value);
          setPassword(e.target.value)
      }}
        value={Password}
        type="password"
        placeholder="Enter password"
        className="w-full h-12 px-4 border border-slate-300 rounded-lg bg-white text-slate-800 placeholder-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
      />
    </div>

    <button
      type="submit"
      className="w-full h-12 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 active:scale-[0.98] transition duration-200"
    >
      Create Account
    </button>


    <p className="text-center text-sm text-slate-500 pt-2">
      Already have an account?
      <a href="#" className="text-ble.target.valueue-600 font-semibold ml-1 hover:underline">
        Login
      </a>
    </p>

  </form>
</div>

  </div>
  )
}

export default App
