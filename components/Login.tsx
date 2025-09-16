
import React from 'react';
import { LeafIcon } from './icons/ActivityIcons';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 bg-eco-light">
      <div className="text-center mb-12">
        <LeafIcon className="w-20 h-20 text-eco-green mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-eco-green-dark">EcoTrek</h1>
        <p className="text-gray-600 mt-2">Track your journey to a greener lifestyle.</p>
      </div>
      <div className="w-full max-w-sm">
        <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} className="bg-white shadow-md rounded-lg px-8 pt-6 pb-8 mb-4">
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
              Email
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="username"
              type="email"
              placeholder="you@example.com"
              defaultValue="alex@ecotrek.com"
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              Password
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
              id="password"
              type="password"
              placeholder="******************"
              defaultValue="password"
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              className="bg-eco-green hover:bg-eco-green-dark text-white font-bold py-2 px-4 rounded-full focus:outline-none focus:shadow-outline w-full"
              type="submit"
            >
              Sign In
            </button>
          </div>
          <p className="text-center text-gray-500 text-xs mt-6">
            Don't have an account? <a href="#" className="text-eco-green hover:underline">Sign Up</a>
          </p>
        </form>
        <p className="text-center text-gray-500 text-xs">
          &copy;2024 EcoTrek Inc. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;
