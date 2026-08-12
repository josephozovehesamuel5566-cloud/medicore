import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Calendar, FileText, Activity, Clock } from 'lucide-react';
import { toast } from 'sonner';

import { useNavigate } from 'react-router-dom';

export default function PatientDashboard() {
  const { user } = useAuth();
  const { appointments, labResults } = useData();
  const navigate = useNavigate();

  // In a real app, we'd filter by the authenticated user's ID
  // Since this is a demo, we filter by the patient name directly for demo data mapping
  const myAppointments = appointments.filter(a => a.patientName === 'Demo Patient' || a.patientId === 'PT-8901');
  const myLabResults = labResults.filter(l => l.patientName === 'Demo Patient' || l.patientId === 'PT-8901');

  const upcomingAppointments = myAppointments.filter(a => a.status === 'Confirmed' || a.status === 'Pending').slice(0, 3);
  const recentResults = myLabResults.slice(0, 3);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Patient Portal</h1>
          <p className="text-muted-foreground text-sm">Welcome back, {user?.name || 'Patient'}. Manage your healthcare journey.</p>
        </div>
        <Button onClick={() => navigate('/portal/patient/appointments')}>
          <Calendar className="mr-2 h-4 w-4" /> Book Appointment
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Upcoming Appointments */}
        <Card className="shadow-sm border-border">
          <CardHeader className="pb-2 border-b border-border/50 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                Upcoming Appointments
              </CardTitle>
              <CardDescription>Your scheduled visits</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[250px]">
              {upcomingAppointments.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
                  <Calendar className="h-8 w-8 mb-2 opacity-20" />
                  <p className="text-sm">No upcoming appointments</p>
                </div>
              ) : (
                <div className="divide-y divide-border/50">
                  {upcomingAppointments.map((apt) => (
                    <div key={apt.id} className="p-4 flex gap-4 hover:bg-muted/50 transition-colors">
                      <div className="flex flex-col items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary shrink-0">
                        <span className="text-xs font-semibold uppercase">{new Date(apt.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                        <span className="text-lg font-bold leading-none">{new Date(apt.date).getDate()}</span>
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="text-sm font-medium">{apt.type}</div>
                        <div className="text-sm text-muted-foreground flex items-center gap-2">
                          <Clock className="h-3 w-3" /> {apt.time}
                        </div>
                        <div className="text-xs text-muted-foreground">with {apt.doctor}</div>
                      </div>
                      <Badge variant={apt.status === 'Confirmed' ? 'default' : 'secondary'} className="self-start">
                        {apt.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Recent Lab Results */}
        <Card className="shadow-sm border-border">
          <CardHeader className="pb-2 border-b border-border/50">
            <CardTitle className="text-base flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              Recent Lab Results
            </CardTitle>
            <CardDescription>Your latest test findings</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[250px]">
              {recentResults.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
                  <Activity className="h-8 w-8 mb-2 opacity-20" />
                  <p className="text-sm">No recent lab results</p>
                </div>
              ) : (
                <div className="divide-y divide-border/50">
                  {recentResults.map((result) => (
                    <div key={result.id} className="p-4 flex gap-4 hover:bg-muted/50 transition-colors">
                      <div className="flex-1 space-y-1">
                        <div className="text-sm font-medium">{result.testName}</div>
                        <div className="text-sm text-muted-foreground">Requested: {result.requestedDate}</div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge variant={result.status === 'Completed' ? 'default' : 'outline'}>
                          {result.status}
                        </Badge>
                        {result.status === 'Completed' && (
                          <Button variant="ghost" size="sm" className="h-6 text-xs px-2 text-primary" onClick={() => toast.info('Full report view available in production')}>
                            <FileText className="mr-1 h-3 w-3" /> View
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
