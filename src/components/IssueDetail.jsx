import { useState, useEffect, useContext } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../App'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Separator } from './ui/separator'
import { 
  ArrowLeft,
  MapPin, 
  Calendar, 
  ThumbsUp,
  User,
  Phone,
  Mail,
  CheckCircle,
  AlertTriangle,
  Clock,
  X
} from 'lucide-react'
import { toast } from 'sonner'

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL
const API = `${BACKEND_URL}/api`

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

export default function IssueDetail() {
  const { id } = useParams()
  const [issue, setIssue] = useState(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)
  const { user } = useContext(AuthContext)

  useEffect(() => {
    fetchIssue()
  }, [id])

  const fetchIssue = async () => {
    try {
      const response = await axios.get(`${API}/issues/${id}`)
      setIssue(response.data)
    } catch (error) {
      console.error('Failed to fetch issue:', error)
      toast.error('Failed to load issue details')
    } finally {
      setLoading(false)
    }
  }

  const handleVerify = async () => {
    setActionLoading(true)
    try {
      await axios.put(`${API}/issues/${id}/verify`)
      toast.success('Issue verified successfully')
      fetchIssue()
    } catch (error) {
      console.error('Failed to verify issue:', error)
      toast.error(error.response?.data?.detail || 'Failed to verify issue')
    } finally {
      setActionLoading(false)
    }
  }

  const handleMarkFake = async () => {
    if (!confirm('Are you sure you want to mark this issue as fake? This action cannot be undone.')) {
      return
    }
    
    setActionLoading(true)
    try {
      await axios.put(`${API}/issues/${id}/fake`)
      toast.success('Issue marked as fake successfully')
      fetchIssue()
    } catch (error) {
      console.error('Failed to mark issue as fake:', error)
      toast.error(error.response?.data?.detail || 'Failed to mark issue as fake')
    } finally {
      setActionLoading(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const canTakeActions = user?.role === 'admin' || user?.role === 'department_head'

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="h-64 bg-gray-200 rounded"></div>
            </div>
            <div className="h-48 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!issue) {
    return (
      <div className="text-center py-12">
        <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Issue not found</h3>
        <p className="text-gray-600">The issue you're looking for doesn't exist or has been removed.</p>
        <Link to="/issues">
          <Button className="mt-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Issues
          </Button>
        </Link>
      </div>
    )
  }

  const priorityInfo = priorityConfig[issue.priority] || priorityConfig.medium
  const statusInfo = statusConfig[issue.status] || statusConfig.pending

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/issues">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Issues
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Issue Details</h1>
          <p className="text-gray-600">ID: {issue.id}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-xl">{issue.title}</CardTitle>
                <div className="flex flex-col gap-2">
                  <Badge className={`${priorityInfo.color} border`}>
                    {issue.priority} priority
                  </Badge>
                  <Badge className={`${statusInfo.color} border`}>
                    {issue.status.replace('_', ' ')}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-gray-700 leading-relaxed">{issue.description}</p>
              </div>
              
              <Separator />
              
              <div>
                <h3 className="font-semibold mb-3">Category</h3>
                <Badge variant="outline" className="text-sm">
                  {issue.category}
                </Badge>
              </div>
              
              <Separator />
              
              <div>
                <h3 className="font-semibold mb-3">Location Details</h3>
                <div className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="font-medium">{issue.location}</p>
                    {issue.latitude && issue.longitude && (
                      <p className="text-sm text-gray-500 mt-1">
                        Coordinates: {issue.latitude.toFixed(6)}, {issue.longitude.toFixed(6)}
                      </p>
                    )}
                  </div>
                </div>
              </div>
              
              {issue.latitude && issue.longitude && (
                <>
                  <Separator />
                  <div>
                    <h3 className="font-semibold mb-3">Location Map</h3>
                    <div className="bg-gray-100 rounded-lg p-6 text-center">
                      <MapPin className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">Map integration placeholder</p>
                      <p className="text-sm text-gray-500 mt-1">
                        Google Maps would be displayed here with the issue location
                      </p>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Actions Card */}
          {canTakeActions && (
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {issue.status === 'pending' && (
                    <Button 
                      onClick={handleVerify}
                      disabled={actionLoading}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Verify Issue
                    </Button>
                  )}
                  
                  {issue.status !== 'fake' && issue.status !== 'resolved' && (
                    <Button 
                      variant="destructive"
                      onClick={handleMarkFake}
                      disabled={actionLoading}
                    >
                      <X className="h-4 w-4 mr-2" />
                      Mark as Fake
                    </Button>
                  )}
                  
                  {issue.status === 'verified' && (
                    <Button variant="outline">
                      <User className="h-4 w-4 mr-2" />
                      Assign Task
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Citizen Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Citizen Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium">{issue.citizen_name}</p>
                  <p className="text-sm text-gray-500">Reporter</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium">{issue.citizen_phone}</p>
                  <p className="text-sm text-gray-500">Phone</p>
                </div>
              </div>
              
              {issue.citizen_email && (
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="font-medium">{issue.citizen_email}</p>
                    <p className="text-sm text-gray-500">Email</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Issue Statistics */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Issue Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ThumbsUp className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">Upvotes</span>
                </div>
                <Badge variant="outline">{issue.upvotes}</Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">Reported</span>
                </div>
                <span className="text-sm text-gray-600">{formatDate(issue.created_at)}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">Last Updated</span>
                </div>
                <span className="text-sm text-gray-600">{formatDate(issue.updated_at)}</span>
              </div>
              
              {issue.verified_by && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">Verified By</span>
                  </div>
                  <span className="text-sm text-gray-600">{issue.verified_by}</span>
                </div>
              )}
              
              {issue.assigned_to && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">Assigned To</span>
                  </div>
                  <span className="text-sm text-gray-600">{issue.assigned_to}</span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}