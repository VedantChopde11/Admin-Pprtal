import { useState, useContext } from "react";
import { AuthContext } from "../App";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);

  // const handleSubmit = async (e) => {
  //   e.preventDefault()
  //   setLoading(true)

  //   setLoading(false)

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(employeeId, password);
      toast.success("Login attempted!");
    } catch (error) {
      toast.error(error.message || "Login failed");
    } finally {
      setLoading(false);
      navigate("/dashboard");
      // Redirect to dashboard even if login fails
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-900 p-4">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDgpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>

      <Card className="w-full max-w-md glass-effect border-white/20 shadow-2xl">
        <CardHeader className="text-center pb-8">
          <div className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5-5h2m5-8V9a2 2 0 00-2-2h-4a2 2 0 00-2 2v3m9 0h-9"
              />
            </svg>
          </div>
          <CardTitle className="text-2xl font-bold text-white">
            Municipal Portal
          </CardTitle>
          <CardDescription className="text-white/80">
            Sign in to access the Municipal Corporation System
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="employeeId" className="text-white/90 font-medium">
                Employee ID
              </Label>
              <Input
                id="employeeId"
                type="text"
                placeholder="Enter your employee ID"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-white/90 font-medium">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-emerald-800 hover:bg-white/90 font-semibold h-12 text-lg"
            >
              {loading ? (
                <>
                  <div className="spinner mr-2"></div>
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <div className="mt-8 p-4 bg-white/10 rounded-lg">
            <p className="text-white/80 text-sm font-medium mb-2">
              Demo Credentials:
            </p>
            <div className="space-y-1 text-xs text-white/70">
              <p>
                <strong>Admin:</strong> ADMIN001 / admin123
              </p>
              <p>
                <strong>Department Head:</strong> DEPT001 / dept123
              </p>
              <p>
                <strong>Field Worker:</strong> FIELD001 / field123
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// import { useState } from 'react'
// import { Button } from './ui/button'
// import { Input } from './ui/input'
// import { Label } from './ui/label'
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
// import { useNavigate } from 'react-router-dom'

// export default function Login() {
//   const [employeeId, setEmployeeId] = useState('')
//   const [password, setPassword] = useState('')
//   const [loading, setLoading] = useState(false)
//   const navigate = useNavigate()

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     setLoading(true)

//     // 🚀 Instead of authentication, directly go to dashboard
//     setTimeout(() => {
//       navigate('/dashboard')  // or whatever your dashboard route is
//     }, 1000)
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-900 p-4">
//       <Card className="w-full max-w-md glass-effect border-white/20 shadow-2xl">
//         <CardHeader className="text-center pb-8">
//           <CardTitle className="text-2xl font-bold text-white">Municipal Portal</CardTitle>
//           <CardDescription className="text-white/80">
//             Sign in to access the Municipal Corporation System
//           </CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div className="space-y-2">
//               <Label htmlFor="employeeId" className="text-white/90 font-medium">Employee ID</Label>
//               <Input
//                 id="employeeId"
//                 type="text"
//                 value={employeeId}
//                 onChange={(e) => setEmployeeId(e.target.value)}
//                 placeholder="Enter your employee ID"
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="password" className="text-white/90 font-medium">Password</Label>
//               <Input
//                 id="password"
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Enter your password"
//                 required
//               />
//             </div>
//             <Button type="submit" disabled={loading} className="w-full">
//               {loading ? 'Redirecting...' : 'Sign In'}
//             </Button>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }
