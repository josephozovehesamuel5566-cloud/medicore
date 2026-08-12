import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Users, Calendar, Activity, DollarSign, ChevronRight } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const chartData = [
  { time: '08:00', patients: 12 },
  { time: '10:00', patients: 28 },
  { time: '12:00', patients: 45 },
  { time: '14:00', patients: 38 },
  { time: '16:00', patients: 52 },
  { time: '18:00', patients: 30 },
  { time: '20:00', patients: 15 },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const { patients, appointments } = useData();
  const navigate = useNavigate();

  const handleExport = () => {
    toast.success('Report generation started', {
      description: 'Your clinical overview report will be downloaded shortly.'
    });
  };

  const todayStr = new Date().toISOString().split('T')[0];
  const todaysAppointments = appointments.filter(a => a.date === todayStr);
  const recentPatients = patients.slice(0, 5);
  
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Dashboard</h1>
          <p className="text-muted-foreground text-sm">
            Welcome back, {user?.name || 'Dr. Smith'}. Here's your clinical overview for today.
          </p>
        </div>
        <Button variant="outline" className="shadow-sm" onClick={handleExport}>
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>
      
      {/* Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { title: 'Total Patients', value: patients.length.toString(), change: '+2 new today', icon: Users, trend: 'up' },
          { title: 'Appointments Today', value: todaysAppointments.length.toString(), change: `${todaysAppointments.filter(a => a.status === 'Pending').length} pending`, icon: Calendar, trend: 'neutral' },
          { title: 'Admitted', value: patients.filter(p => p.status === 'Admitted').length.toString(), change: 'Stable', icon: Activity, trend: 'neutral' },
          { title: 'Daily Revenue', value: '$12,450', change: '+5.2%', icon: DollarSign, trend: 'up' },
        ].map((metric, i) => (
          <Card key={i} className="shadow-sm border-border transition-all duration-300 ease-out hover:-translate-y-[2px] hover:shadow-md group cursor-default">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">{metric.title}</CardTitle>
              <metric.icon className="h-4 w-4 text-primary transition-transform duration-300 group-hover:scale-110" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold tracking-tight">{metric.value}</div>
              <p className={`text-xs mt-1 ${metric.trend === 'down' ? 'text-muted-foreground' : 'text-success'}`}>
                {metric.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Charts & Tables */}
      <div className="grid gap-8 md:grid-cols-7">
        
        {/* Chart */}
        <Card className="md:col-span-4 shadow-sm border-border">
          <CardHeader>
            <CardTitle>Patient Flow</CardTitle>
            <CardDescription>Hourly patient intake and activity across all departments.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="time" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '10px', border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)' }}
                    itemStyle={{ color: 'var(--foreground)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="patients" 
                    stroke="var(--primary)" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorPatients)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        {/* Recent Patients Table */}
        <Card className="md:col-span-3 shadow-sm border-border flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="space-y-1">
              <CardTitle>Recent Patients</CardTitle>
              <CardDescription>Latest patient activity.</CardDescription>
            </div>
            <Button variant="ghost" size="icon" className="group" onClick={() => navigate('/admin/patients')} aria-label="View all patients">
              <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Button>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead className="pl-6 text-xs uppercase tracking-wider">Patient</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider">Status</TableHead>
                  <TableHead className="text-right pr-6 text-xs uppercase tracking-wider">Visit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentPatients.map((patient) => (
                  <TableRow 
                    key={patient.id} 
                    className="cursor-pointer hover:bg-muted/30"
                    onClick={() => navigate(`/admin/patients/${patient.id}`)}
                  >
                    <TableCell className="pl-6">
                      <div className="font-medium text-sm">{patient.name}</div>
                      <div className="text-xs text-muted-foreground">{patient.department}</div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={patient.status === 'Admitted' ? 'default' : patient.status === 'Discharged' ? 'secondary' : 'outline'}
                        className={`text-[10px] uppercase font-semibold tracking-wider ${patient.status === 'Admitted' ? 'bg-success/10 text-success hover:bg-success/20 border-transparent' : ''}`}
                      >
                        {patient.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6 text-xs text-muted-foreground">
                      {patient.lastVisit}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
