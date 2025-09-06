import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { 
  Download, 
  FileText, 
  Calendar,
  BarChart3,
  PieChart,
  TrendingUp,
  MapPin
} from 'lucide-react'
import { toast } from 'sonner'

const reportTypes = [
  {
    id: 'issues_summary',
    title: 'Issues Summary Report',
    description: 'Complete overview of all reported issues with status and category breakdown',
    icon: BarChart3,
    formats: ['PDF', 'Excel']
  },
  {
    id: 'category_wise',
    title: 'Category-wise Analysis',
    description: 'Detailed analysis of issues by category with trends and statistics',
    icon: PieChart,
    formats: ['PDF', 'Excel']
  },
  {
    id: 'area_wise',
    title: 'Area-wise Report',
    description: 'Geographic distribution of issues by location and area',
    icon: MapPin,
    formats: ['PDF', 'Excel']
  },
  {
    id: 'performance',
    title: 'Performance Report',
    description: 'Employee and department performance metrics with resolution rates',
    icon: TrendingUp,
    formats: ['PDF', 'Excel']
  },
  {
    id: 'citizen_credits',
    title: 'Citizen Credits Report',
    description: 'Report on citizen participation, credits, and contribution statistics',
    icon: FileText,
    formats: ['PDF', 'Excel']
  }
]

const timeRanges = [
  { value: 'last_7_days', label: 'Last 7 Days' },
  { value: 'last_30_days', label: 'Last 30 Days' },
  { value: 'last_3_months', label: 'Last 3 Months' },
  { value: 'last_6_months', label: 'Last 6 Months' },
  { value: 'last_year', label: 'Last Year' },
  { value: 'custom', label: 'Custom Range' }
]

export default function Reports() {
  const [selectedTimeRange, setSelectedTimeRange] = useState('last_30_days')
  const [downloadingReports, setDownloadingReports] = useState(new Set())

  const handleDownload = async (reportId, format) => {
    const reportKey = `${reportId}_${format}`
    setDownloadingReports(prev => new Set([...prev, reportKey]))
    
    try {
      // Simulate API call for report generation
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Create a dummy blob for demonstration
      const blob = new Blob(['Sample report content'], { type: 'application/octet-stream' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${reportId}_${selectedTimeRange}.${format.toLowerCase()}`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      
      toast.success(`${format} report downloaded successfully!`)
    } catch (error) {
      console.error('Failed to download report:', error)
      toast.error('Failed to download report')
    } finally {
      setDownloadingReports(prev => {
        const newSet = new Set(prev)
        newSet.delete(reportKey)
        return newSet
      })
    }
  }

  const formatTimeRange = (range) => {
    const ranges = {
      last_7_days: 'Last 7 Days',
      last_30_days: 'Last 30 Days',
      last_3_months: 'Last 3 Months',
      last_6_months: 'Last 6 Months',
      last_year: 'Last Year',
      custom: 'Custom Range'
    }
    return ranges[range] || range
  }

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600">Generate and download comprehensive reports</p>
        </div>
        <Badge variant="outline" className="sm:w-auto">
          {formatTimeRange(selectedTimeRange)}
        </Badge>
      </div>

      {/* Time Range Selector */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Select Time Range
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
              <SelectTrigger className="w-full sm:w-64">
                <SelectValue placeholder="Select time range" />
              </SelectTrigger>
              <SelectContent>
                {timeRanges.map(range => (
                  <SelectItem key={range.value} value={range.value}>
                    {range.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {selectedTimeRange === 'custom' && (
              <div className="flex gap-2">
                <input
                  type="date"
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                  placeholder="From"
                />
                <input
                  type="date"
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                  placeholder="To"
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Report Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportTypes.map((report) => {
          const IconComponent = report.icon
          
          return (
            <Card key={report.id} className="hover-lift">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-emerald-100 rounded-lg">
                    <IconComponent className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{report.title}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">{report.description}</p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700">Available formats:</span>
                    {report.formats.map(format => (
                      <Badge key={format} variant="outline" className="text-xs">
                        {format}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    {report.formats.map(format => {
                      const reportKey = `${report.id}_${format}`
                      const isDownloading = downloadingReports.has(reportKey)
                      
                      return (
                        <Button
                          key={format}
                          size="sm"
                          variant={format === 'PDF' ? 'default' : 'outline'}
                          onClick={() => handleDownload(report.id, format)}
                          disabled={isDownloading}
                          className="flex-1"
                        >
                          {isDownloading ? (
                            <>
                              <div className="spinner mr-2 h-3 w-3"></div>
                              Generating...
                            </>
                          ) : (
                            <>
                              <Download className="h-4 w-4 mr-2" />
                              Download {format}
                            </>
                          )}
                        </Button>
                      )
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Recent Downloads */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Recent Downloads
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { name: 'Issues Summary Report - Last 30 Days.pdf', date: '2025-01-15', size: '2.4 MB' },
              { name: 'Category-wise Analysis - Last 3 Months.xlsx', date: '2025-01-14', size: '1.8 MB' },
              { name: 'Performance Report - Last Year.pdf', date: '2025-01-13', size: '3.1 MB' }
            ].map((download, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded">
                    <FileText className="h-4 w-4 text-gray-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{download.name}</p>
                    <p className="text-xs text-gray-500">Downloaded on {download.date}</p>
                  </div>
                </div>
                <div className="text-xs text-gray-500">
                  {download.size}
                </div>
              </div>
            ))}
            
            {/* Empty state when no recent downloads */}
            <div className="text-center py-8 text-gray-500">
              <FileText className="h-8 w-8 mx-auto mb-2 text-gray-400" />
              <p className="text-sm">No recent downloads</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}