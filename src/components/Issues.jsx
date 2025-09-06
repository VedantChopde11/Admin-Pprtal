import { useState, useEffect, useContext } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../App'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  ThumbsUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  X
} from 'lucide-react'
import { toast } from 'sonner'

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL
const API = `${BACKEND_URL}/api`

const issueCategories = [
  'Water & Drainage', 'Electricity & Streetlights', 'Roads & Transport',
  'Public Health & Safety', 'Environment & Parks', 'Building & Infrastructure',
  'Emergency Services', 'Animal Care & Control', 'Pollution & Air Quality',
  'Noise Complaints', 'Traffic & Parking', 'Digital/IT Services',
  'Community & Social Issues', 'Public Amenities', 'Other'
]

const priorityConfig = {
  urgent: { color: 'bg-red-100 text-red-800 border-red-200', icon: AlertTriangle },
  high: { color: 'bg-orange-100 text-orange-800 border-orange-200', icon: AlertTriangle },
  medium: { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: Clock },
  low: { color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle }
}

const statusConfig = {
  pending: { color: 'bg-gray-100 text-gray-800 border-gray-200', icon: Clock },
  verified: { color: 'bg-blue-100 text-blue-800 border-blue-200', icon: CheckCircle },
  assigned: { color: 'bg-purple-100 text-purple-800 border-purple-200', icon: Clock },
  in_progress: { color: 'bg-indigo-100 text-indigo-800 border-indigo-200', icon: Clock },
  resolved: { color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle },
  fake: { color: 'bg-red-100 text-red-800 border-red-200', icon: X }
}

export default function Issues() {
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const { user } = useContext(AuthContext)

  useEffect(() => {
    fetchIssues()
  }, [selectedCategory, selectedStatus])

  const fetchIssues = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (selectedCategory) params.append('category', selectedCategory)
      if (selectedStatus) params.append('status', selectedStatus)
      
      const response = await axios.get(`${API}/issues?${params.toString()}`)
      setIssues(response.data)
    } catch (error) {
      console.error('Failed to fetch issues:', error)
      toast.error('Failed to load issues')
    } finally {
      setLoading(false)
    }
  }

  const filteredIssues = issues.filter(issue =>
    issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    issue.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    issue.location.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Issues Management</h1>
          <p className="text-gray-600">Monitor and manage citizen reported issues</p>
        </div>
        <div className="text-sm text-gray-500">
          Total: {filteredIssues.length} issues
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search issues by title, description, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full lg:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Categories</SelectItem>
                {issueCategories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full lg:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="assigned">Assigned</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="fake">Fake</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Issues List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-16 bg-gray-200 rounded"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredIssues.map((issue) => {
            const priorityInfo = priorityConfig[issue.priority] || priorityConfig.medium
            const statusInfo = statusConfig[issue.status] || statusConfig.pending
            
            return (
              <Card key={issue.id} className="hover-lift hover:shadow-lg transition-all duration-200">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl font-semibold mb-2">
                        {issue.title}
                      </CardTitle>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={`text-xs ${priorityInfo.color} border`}>
                          {issue.priority} priority
                        </Badge>
                        <Badge className={`text-xs ${statusInfo.color} border`}>
                          {issue.status.replace('_', ' ')}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {issue.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Description:</h4>
                    <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                      {issue.description}
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <span className="font-medium">Location:</span>
                          <span className="text-gray-600">{issue.location}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="font-medium">Reported:</span>
                          <span className="text-gray-600">{formatDate(issue.created_at)}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <ThumbsUp className="h-4 w-4 text-gray-400" />
                          <span className="font-medium">Upvotes:</span>
                          <span className="text-gray-600">{issue.upvotes}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div>
                          <span className="font-medium">Citizen:</span>
                          <span className="text-gray-600 ml-2">{issue.citizen_name}</span>
                        </div>
                        
                        <div>
                          <span className="font-medium">Phone:</span>
                          <span className="text-gray-600 ml-2">{issue.citizen_phone}</span>
                        </div>
                        
                        {issue.citizen_email && (
                          <div>
                            <span className="font-medium">Email:</span>
                            <span className="text-gray-600 ml-2">{issue.citizen_email}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t flex gap-2">
                    <Link to={`/issues/${issue.id}`} className="flex-1">
                      <Button size="sm" className="w-full">
                        View Full Details
                      </Button>
                    </Link>
                    {(user?.role === 'admin' || user?.role === 'department_head') && issue.status === 'pending' && (
                      <Button size="sm" variant="outline" className="flex-1">
                        Quick Verify
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {!loading && filteredIssues.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No issues found</h3>
            <p className="text-gray-600">
              {searchTerm || selectedCategory || selectedStatus
                ? 'Try adjusting your filters to see more issues.'
                : 'No issues have been reported yet.'}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}