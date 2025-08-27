"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginAdmin() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const [users, setUsers] = useState([]);

  // useEffect(() => {
  //   fetch("http://192.168.1.6:8080/api/auth/login")
  //     .then(response => response.json())
  //     .then(data => setUsers(data))
  //     .catch(error => console.error("Error:", error));
  // }, []);

  const handleLogin = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    // const user = users.find((u: { phone: string; password: string; }) => u.phone === phone && u.password === password);
    // if (user) {
      router.push('./dashboard_admin');
    // } else {
    //   alert("Invalid phone or password");
    // }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(/background_login.png)`,
          backgroundSize: "cover"
        }}
      />

      {/* login form container */}
      <div className="relative z-10 flex items-center justify-end min-h-screen pr-8 md:pr-16 ">
        <div className="bg-white/30 backdrop-blur-sm  rounded-3xl shadow-2xl p-8 w-full max-w-md">
          {/* header form */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2 text-left">Admin Login</h1>
          </div>
          <form onSubmit={handleLogin} className="space-y-6 ">
            {/* input phone number */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                phone number
              </label>
              <input
                type="phone"
                value={[phone]}
                onChange={(e) => setPhone(e.target.value)}
                style={{
                  backgroundColor: phone ? '#D8E7F5' : '#D8E7F5',
                  color: phone ? '#000000' : '#000000',
                }}
                placeholder="Enter your phone number"
                className="w-full px-4 py-3 border-0 rounded-xl focus:ring-2 transition-all duration-200 outline-none"
                required
              />
            </div>

            {/* input password */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                style={{
                  backgroundColor: phone ? '#D8E7F5' : '#D8E7F5',
                  color: phone ? '#000000' : '#000000',
                }}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 bg-gray-100 border-0 rounded-xl focus:ring-2 focus:ring-orange-400 focus:bg-white transition-all duration-200 outline-none"
                required
              />
              <div className="text-right mt-2">
                <a href="#" className="text-sm text-gray-500 hover:text-orange-500 transition-colors">
                  Forgot Password?
                </a>
              </div>
            </div>

            {/* login button */}
            <button
              type="submit"
              onClick={handleLogin}
              className="w-full bg-orange-400 hover:bg-orange-500 text-white font-bold py-4 rounded-xl transition-all duration-200 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
            >
              Login as Admin
            </button>

            {/* login form student */}
            <div className="text-center mt-6">
              <span className="text-gray-600">Are you a student? </span>
              <a href="#" className="text-gray-800 font-semibold hover:text-orange-500 transition-colors">
                Login as a student
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
