import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  User,
  Calendar,
  MapPin
} from 'lucide-react'

// Placeholder component for Tasks
export default function Tasks() {
  const [tasks] = useState([
    {
      id: '1',
      title: 'Fix Water Pipe Burst on Main Street',
      department: 'Water & Drainage',
      priority: 'urgent',
      status: 'in_progress',
      assignedTo: 'Mike Worker',
      deadline: '2025-01-20T18:00:00Z',
      location: 'Main Street, Block A',
      description: 'Water pipe burst causing flooding in the area'
    },
    {
      id: '2',
      title: 'Replace Street Light',
      department: 'Electricity & Streetlights',
      priority: 'medium',
      status: 'not_started',
      assignedTo: 'John Electrician',
      deadline: '2025-01-22T12:00:00Z',
      location: 'Park Avenue, Near School',
      description: 'Street light not working, needs replacement'
    },
    {
      id: '3',
      title: 'Road Pothole Repair',
      department: 'Roads & Transport',
      priority: 'high',
      status: 'completed',
      assignedTo: 'Road Maintenance Team',
      deadline: '2025-01-18T16:00:00Z',
      location: 'Highway 101, Mile 5',
      description: 'Large pothole causing traffic issues'
    }
  ])

  const priorityConfig = {
    urgent: { color: 'bg-red-100 text-red-800 border-red-200', icon: AlertTriangle },
    high: { color: 'bg-orange-100 text-orange-800 border-orange-200', icon: AlertTriangle },
    medium: { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: Clock },
    low: { color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle }
  }

  const statusConfig = {
    not_started: { color: 'bg-gray-100 text-gray-800 border-gray-200', icon: Clock },
    in_progress: { color: 'bg-blue-100 text-blue-800 border-blue-200', icon: Clock },
    completed: { color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle },
    delayed: { color: 'bg-red-100 text-red-800 border-red-200', icon: AlertTriangle }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const isOverdue = (deadline) => {
    return new Date(deadline) < new Date()
  }

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Task Management</h1>
          <p className="text-gray-600">Manage and track field worker tasks</p>
        </div>
        <div className="text-sm text-gray-500">
          Total: {tasks.length} tasks
        </div>
      </div>

      {/* Task Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Not Started</p>
                <p className="text-2xl font-bold">
                  {tasks.filter(t => t.status === 'not_started').length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-blue-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-indigo-100 text-sm">In Progress</p>
                <p className="text-2xl font-bold">
                  {tasks.filter(t => t.status === 'in_progress').length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-indigo-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Completed</p>
                <p className="text-2xl font-bold">
                  {tasks.filter(t => t.status === 'completed').length}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500 to-pink-600 text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm">Overdue</p>
                <p className="text-2xl font-bold">
                  {tasks.filter(t => isOverdue(t.deadline) && t.status !== 'completed').length}
                </p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tasks List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {tasks.map((task) => {
          const priorityInfo = priorityConfig[task.priority] || priorityConfig.medium
          const statusInfo = statusConfig[task.status] || statusConfig.not_started
          const overdue = isOverdue(task.deadline) && task.status !== 'completed'
          
          return (
            <Card key={task.id} className={`hover-lift ${overdue ? 'border-red-200' : ''}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg font-semibold line-clamp-2">
                    {task.title}
                  </CardTitle>
                  <div className="flex flex-col gap-1 ml-2">
                    <Badge className={`text-xs ${priorityInfo.color} border`}>
                      {task.priority}
                    </Badge>
                    <Badge className={`text-xs ${statusInfo.color} border`}>
                      {task.status.replace('_', ' ')}
                    </Badge>
                    {overdue && (
                      <Badge className="text-xs bg-red-100 text-red-800 border-red-200">
                        Overdue
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600 line-clamp-2">
                  {task.description}
                </p>
                
                <div className="space-y-2 text-xs text-gray-500">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {task.department}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    <span>{task.assignedTo}</span>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span className="truncate">{task.location}</span>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span className={overdue ? 'text-red-600 font-medium' : ''}>
                      Due: {formatDate(task.deadline)}
                    </span>
                  </div>
                </div>
                
                <div className="pt-2 border-t flex gap-2">
                  {task.status === 'not_started' && (
                    <Button size="sm" variant="outline" className="flex-1">
                      Start Task
                    </Button>
                  )}
                  {task.status === 'in_progress' && (
                    <Button size="sm" className="flex-1">
                      Mark Complete
                    </Button>
                  )}
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {tasks.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks assigned</h3>
            <p className="text-gray-600">Tasks will appear here once they are assigned to field workers.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}