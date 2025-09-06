// import { useState, useEffect, useContext } from 'react'
// import axios from 'axios'
// import { AuthContext } from '../App'
// import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
// import { Badge } from './ui/badge'
// import {
//   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
//   PieChart, Pie, Cell
// } from 'recharts'
// import {
//   AlertTriangle, CheckCircle, Clock, MapPin,
//   TrendingUp, Users, Calendar
// } from 'lucide-react'
// import { toast } from 'sonner'

// const BACKEND_URL = import.meta.env.VITE_BACKEND_URL
// const API = `${BACKEND_URL}/api`
// const COLORS = ['#059669', '#0891b2', '#7c3aed', '#dc2626', '#ea580c']

// export default function Dashboard() {
//   const { user } = useContext(AuthContext)
//   const [stats, setStats] = useState(null)
//   const [loading, setLoading] = useState(true)

//   // Fallback dummy user if not logged in
//   const currentUser = user || {
//     name: 'Demo User',
//     role: 'Guest',
//     employee_id: 'GUEST001'
//   }

//   // Fallback dummy stats
//   const dummyStats = {
//     total_issues: 1247,
//     active_issues: 87,
//     resolved_issues: 1160,
//     pending_tasks: 50,
//     category_wise_stats: {
//       Water: 200,
//       Electricity: 150,
//       Roads: 300,
//       Garbage: 250,
//       Other: 347
//     },
//     area_wise_stats: {
//       Downtown: 400,
//       Uptown: 300,
//       Suburbs: 547
//     }
//   }

//   useEffect(() => {
//     fetchDashboardStats()
//   }, [])

//   const fetchDashboardStats = async () => {
//     try {
//       const response = await axios.get(`${API}/dashboard/stats`)
//       setStats(response.data)
//     } catch (error) {
//       console.error('Failed to fetch dashboard stats:', error)
//       toast.error('Failed to load dashboard data. Showing demo stats.')
//       setStats(dummyStats)
//     } finally {
//       setLoading(false)
//     }
//   }

//   if (loading) {
//     return (
//       <div className="space-y-6">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {[1, 2, 3, 4].map(i => (
//             <Card key={i} className="animate-pulse">
//               <CardContent className="p-6">
//                 <div className="h-16 bg-gray-200 rounded"></div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     )
//   }

//   // Use effectiveStats to ensure dashboard always renders
//   const effectiveStats = stats || dummyStats

//   const categoryData = Object.entries(effectiveStats.category_wise_stats).map(([name, value]) => ({
//     name: name.length > 15 ? name.substring(0, 15) + '...' : name,
//     value,
//     fullName: name
//   }))

//   const areaData = Object.entries(effectiveStats.area_wise_stats).map(([name, value]) => ({
//     name: name.length > 20 ? name.substring(0, 20) + '...' : name,
//     value,
//     fullName: name
//   }))

//   return (
//     <div className="space-y-6 fade-in">
//       {/* Greeting */}
//       <div className="text-xl font-semibold text-gray-800">
//         Welcome, {currentUser.name} ({currentUser.role})
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <Card className="hover-lift bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-emerald-100 text-sm font-medium">Total Issues</p>
//                 <p className="text-3xl font-bold">{effectiveStats.total_issues}</p>
//               </div>
//               <AlertTriangle className="h-12 w-12 text-emerald-200" />
//             </div>
//           </CardContent>
//         </Card>

//         <Card className="hover-lift bg-gradient-to-br from-blue-500 to-cyan-600 text-white border-0">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-blue-100 text-sm font-medium">Active Issues</p>
//                 <p className="text-3xl font-bold">{effectiveStats.active_issues}</p>
//               </div>
//               <Clock className="h-12 w-12 text-blue-200" />
//             </div>
//           </CardContent>
//         </Card>

//         <Card className="hover-lift bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-green-100 text-sm font-medium">Resolved Issues</p>
//                 <p className="text-3xl font-bold">{effectiveStats.resolved_issues}</p>
//               </div>
//               <CheckCircle className="h-12 w-12 text-green-200" />
//             </div>
//           </CardContent>
//         </Card>

//         <Card className="hover-lift bg-gradient-to-br from-purple-500 to-indigo-600 text-white border-0">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-purple-100 text-sm font-medium">Pending Tasks</p>
//                 <p className="text-3xl font-bold">{effectiveStats.pending_tasks}</p>
//               </div>
//               <Users className="h-12 w-12 text-purple-200" />
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Charts */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <Card className="hover-lift">
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <BarChart className="h-5 w-5 text-emerald-600" />
//               Issues by Category
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="h-80">
//               <ResponsiveContainer width="100%" height="100%">
//                 <BarChart data={categoryData}>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis
//                     dataKey="name"
//                     angle={-45}
//                     textAnchor="end"
//                     height={80}
//                     fontSize={12}
//                   />
//                   <YAxis />
//                   <Tooltip formatter={(value, name, props) => [value, props.payload.fullName]} />
//                   <Bar dataKey="value" fill="#059669" radius={4} />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           </CardContent>
//         </Card>

//         <Card className="hover-lift">
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <MapPin className="h-5 w-5 text-emerald-600" />
//               Issues by Area
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="h-80">
//               <ResponsiveContainer width="100%" height="100%">
//                 <PieChart>
//                   <Pie
//                     data={areaData}
//                     cx="50%"
//                     cy="50%"
//                     outerRadius={80}
//                     fill="#8884d8"
//                     dataKey="value"
//                     label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
//                   >
//                     {areaData.map((entry, index) => (
//                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                     ))}
//                   </Pie>
//                   <Tooltip formatter={(value, name, props) => [value, props.payload.fullName]} />
//                 </PieChart>
//               </ResponsiveContainer>
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Recent Activity & Quick Actions */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <Card className="lg:col-span-2 hover-lift">
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <TrendingUp className="h-5 w-5 text-emerald-600" />
//               Performance Overview
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-4">
//               <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg">
//                 <div>
//                   <p className="font-medium text-emerald-800">Resolution Rate</p>
//                   <p className="text-sm text-emerald-600">
//                     {effectiveStats.total_issues > 0 ? Math.round((effectiveStats.resolved_issues / effectiveStats.total_issues) * 100) : 0}% of total issues resolved
//                   </p>
//                 </div>
//                 <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
//                   {effectiveStats.resolved_issues}/{effectiveStats.total_issues}
//                 </Badge>
//               </div>

//               <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
//                 <div>
//                   <p className="font-medium text-blue-800">Active Issues</p>
//                   <p className="text-sm text-blue-600">Issues currently being processed</p>
//                 </div>
//                 <Badge variant="secondary" className="bg-blue-100 text-blue-800">
//                   {effectiveStats.active_issues}
//                 </Badge>
//               </div>

//               <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
//                 <div>
//                   <p className="font-medium text-purple-800">Pending Tasks</p>
//                   <p className="text-sm text-purple-600">Tasks awaiting assignment or completion</p>
//                 </div>
//                 <Badge variant="secondary" className="bg-purple-100 text-purple-800">
//                   {effectiveStats.pending_tasks}
//                 </Badge>
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         <Card className="hover-lift">
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <Calendar className="h-5 w-5 text-emerald-600" />
//               Citizen Credits
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-4">
//               <div className="text-center p-6 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg text-white">
//                 <div className="text-2xl font-bold mb-2">1,247</div>
//                 <div className="text-sm text-emerald-100">Total Credits Awarded</div>
//               </div>

//               <div className="space-y-3">
//                 <div className="flex items-center justify-between text-sm">
//                   <span className="text-gray-600">Top Contributors</span>
//                   <Badge variant="outline">15 Active</Badge>
//                 </div>

//                 <div className="flex items-center justify-between text-sm">
//                   <span className="text-gray-600">Verified Reports</span>
//                   <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
//                     {effectiveStats.total_issues - Math.round(effectiveStats.total_issues * 0.1)}
//                   </Badge>
//                 </div>

//                 <div className="flex items-center justify-between text-sm">
//                   <span className="text-gray-600">Fake Reports</span>
//                   <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
//                     {Math.round(effectiveStats.total_issues * 0.1)}
//                   </Badge>
//                 </div>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }

import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../App";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  MapPin,
  TrendingUp,
  Users,
  Calendar,
} from "lucide-react";
import { toast } from "sonner";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const COLORS = ["#059669", "#0891b2", "#7c3aed", "#dc2626", "#ea580c"];

// Dummy stats to render initially
const dummyStats = {
  total_issues: 1247,
  active_issues: 87,
  resolved_issues: 1160,
  pending_tasks: 50,
  category_wise_stats: {
    Water: 200,
    Electricity: 150,
    Roads: 300,
    Garbage: 250,
    Other: 347,
  },
  area_wise_stats: {
    Downtown: 400,
    Uptown: 300,
    Suburbs: 547,
  },
};

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  // Fallback dummy user if not logged in
  const currentUser = user || {
    name: "Demo User",
    role: "Guest",
    employee_id: "GUEST001",
  };

  const [stats, setStats] = useState(dummyStats);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await axios.get(`${API}/dashboard/stats`);
      const data = response.data;
      // Validate API response
      if (
        data &&
        data.total_issues !== undefined &&
        data.category_wise_stats &&
        data.area_wise_stats
      ) {
        setStats(data);
      } else {
        toast.error("Invalid dashboard data from server, showing demo stats.");
        setStats(dummyStats);
      }
    } catch (error) {
      console.error("Failed to fetch dashboard stats:", error);
      toast.error("Failed to load dashboard data. Showing demo stats.");
      setStats(dummyStats);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-16 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const categoryData = Object.entries(stats.category_wise_stats).map(
    ([name, value]) => ({
      name: name.length > 15 ? name.substring(0, 15) + "..." : name,
      value,
      fullName: name,
    })
  );

  const areaData = Object.entries(stats.area_wise_stats).map(
    ([name, value]) => ({
      name: name.length > 20 ? name.substring(0, 20) + "..." : name,
      value,
      fullName: name,
    })
  );

  return (
    <div className="space-y-6 fade-in">
      {/* Greeting */}
      <div className="text-xl font-semibold text-gray-800">
        Welcome, {currentUser.name} ({currentUser.role})
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover-lift bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-100 text-sm font-medium">
                  Total Issues
                </p>
                <p className="text-3xl font-bold">{stats.total_issues}</p>
              </div>
              <AlertTriangle className="h-12 w-12 text-emerald-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover-lift bg-gradient-to-br from-blue-500 to-cyan-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">
                  Active Issues
                </p>
                <p className="text-3xl font-bold">{stats.active_issues}</p>
              </div>
              <Clock className="h-12 w-12 text-blue-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover-lift bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium">
                  Resolved Issues
                </p>
                <p className="text-3xl font-bold">{stats.resolved_issues}</p>
              </div>
              <CheckCircle className="h-12 w-12 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover-lift bg-gradient-to-br from-purple-500 to-indigo-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium">
                  Pending Tasks
                </p>
                <p className="text-3xl font-bold">{stats.pending_tasks}</p>
              </div>
              <Users className="h-12 w-12 text-purple-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="hover-lift">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="h-5 w-5 text-emerald-600" />
              Issues by Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="name"
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    fontSize={12}
                  />
                  <YAxis />
                  <Tooltip
                    formatter={(value, name, props) => [
                      value,
                      props.payload.fullName,
                    ]}
                  />
                  <Bar dataKey="value" fill="#059669" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-lift">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-emerald-600" />
              Issues by Area
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={areaData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value, percent }) =>
                      `${name}: ${value} (${(percent * 100).toFixed(0)}%)`
                    }
                  >
                    {areaData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name, props) => [
                      value,
                      props.payload.fullName,
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 hover-lift">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-600" />
              Performance Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg">
                <div>
                  <p className="font-medium text-emerald-800">
                    Resolution Rate
                  </p>
                  <p className="text-sm text-emerald-600">
                    {stats.total_issues > 0
                      ? Math.round(
                          (stats.resolved_issues / stats.total_issues) * 100
                        )
                      : 0}
                    % of total issues resolved
                  </p>
                </div>
                <Badge
                  variant="secondary"
                  className="bg-emerald-100 text-emerald-800"
                >
                  {stats.resolved_issues}/{stats.total_issues}
                </Badge>
              </div>

              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium text-blue-800">Active Issues</p>
                  <p className="text-sm text-blue-600">
                    Issues currently being processed
                  </p>
                </div>
                <Badge
                  variant="secondary"
                  className="bg-blue-100 text-blue-800"
                >
                  {stats.active_issues}
                </Badge>
              </div>

              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                <div>
                  <p className="font-medium text-purple-800">Pending Tasks</p>
                  <p className="text-sm text-purple-600">
                    Tasks awaiting assignment or completion
                  </p>
                </div>
                <Badge
                  variant="secondary"
                  className="bg-purple-100 text-purple-800"
                >
                  {stats.pending_tasks}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-lift">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-emerald-600" />
              Citizen Credits
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center p-6 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg text-white">
                <div className="text-2xl font-bold mb-2">1,247</div>
                <div className="text-sm text-emerald-100">
                  Total Credits Awarded
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Top Contributors</span>
                  <Badge variant="outline">15 Active</Badge>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Verified Reports</span>
                  <Badge
                    variant="outline"
                    className="bg-green-50 text-green-700 border-green-200"
                  >
                    {stats.total_issues - Math.round(stats.total_issues * 0.1)}
                  </Badge>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Fake Reports</span>
                  <Badge
                    variant="outline"
                    className="bg-red-50 text-red-700 border-red-200"
                  >
                    {Math.round(stats.total_issues * 0.1)}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
