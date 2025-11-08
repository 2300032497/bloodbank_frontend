
import React from "react";

export default function Login() {
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold mb-4 text-center text-red-600">Login</h2>
      <form>
        <input type="email" placeholder="Email" className="w-full border p-2 mb-4 rounded" />
        <input type="password" placeholder="Password" className="w-full border p-2 mb-4 rounded" />
        <button className="w-full bg-red-600 text-white p-2 rounded">Login</button>
      </form>
    </div>
  );
}
