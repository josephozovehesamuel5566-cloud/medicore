import React, { useState } from 'react';
import { useData } from '@/contexts/DataContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Bell, Calendar, User, Activity, FileText, Microscope, Stethoscope, ChevronRight } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

type LabResultData = ReturnType<typeof useData>['labResults'][0];

export default function DoctorDashboard() {
  const { appointments, notifications, labResults, markNotificationRead } = useData();
  const { user } = useAuth();
  
  const [selectedResult, setSelectedResult] = useState<LabResultData | null>(null);

  const todayAppointments = appointments.filter(a => a.status !== 'Cancelled' && a.status !== 'Completed').slice(0, 4);
  const myNotifications = notifications.filter(n => n.userId === 'doctor-id'); // In real app, match user.id

  const handleNotificationClick = (notif: typeof notifications[0]) => {
    markNotificationRead(notif.id);
    
    // Find the lab result this notification refers to (simple match for demo)
    const resultMatch = labResults.find(r => notif.message.includes(r.testName) && notif.message.includes(r.patientName));
    if (resultMatch) {
      setSelectedResult(resultMatch);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Doctor Workspace</h1>
          <p className="text-muted-foreground text-sm">Welcome back, {user?.name}. Here is your clinical overview for today.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Notifications / Inbox */}
        <Card className="col-span-1 shadow-sm border-border lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2 border-b border-border/50">
            <div className="space-y-1">
              <CardTitle className="text-base flex items-center gap-2">
                <Bell className="h-4 w-4 text-primary" />
                Clinical Inbox
              </CardTitle>
              <CardDescription>Recent alerts, lab results, and messages</CardDescription>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
              {myNotifications.filter(n => !n.isRead).length} New
            </Badge>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[300px]">
              {myNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
                  <Bell className="h-8 w-8 mb-2 opacity-20" />
                  <p className="text-sm">Inbox is empty</p>
                </div>
              ) : (
                <div className="divide-y divide-border/50">
                  {myNotifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      className={`p-4 flex gap-4 hover:bg-muted/50 transition-colors cursor-pointer ${!notif.isRead ? 'bg-primary/5' : ''}`}
                      onClick={() => handleNotificationClick(notif)}
                    >
                      <div className="mt-1 h-2 w-2 rounded-full shrink-0 bg-primary opacity-80" style={{ visibility: notif.isRead ? 'hidden' : 'visible' }} />
                      <div className="flex-1 space-y-1">
                        <div className="text-sm font-medium leading-none">{notif.title}</div>
                        <div className="text-sm text-muted-foreground">{notif.message}</div>
                        <div className="text-xs text-muted-foreground/60 pt-1">
                          {new Date(notif.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground self-center shrink-0" />
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Appointments Queue */}
        <Card className="col-span-1 shadow-sm border-border">
          <CardHeader className="pb-2 border-b border-border/50">
            <CardTitle className="text-base flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              Today's Schedule
            </CardTitle>
            <CardDescription>Your upcoming patients</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[300px]">
              <div className="divide-y divide-border/50">
                {todayAppointments.map(apt => (
                  <div key={apt.id} className="p-4 flex flex-col gap-2 hover:bg-muted/50 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm">{apt.patientName}</span>
                      <Badge variant="outline" className="text-[10px]">{apt.time}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Stethoscope className="h-3 w-3" />
                      <span>{apt.type} • {apt.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Result Details Dialog (View Mode) */}
      <Dialog open={!!selectedResult} onOpenChange={(open) => !open && setSelectedResult(null)}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Activity className="h-5 w-5 text-primary" />
              Laboratory Result Details
            </DialogTitle>
            <DialogDescription>
              {selectedResult?.id} — Generated on {selectedResult?.resultDate || selectedResult?.requestedDate}
            </DialogDescription>
          </DialogHeader>
          
          {selectedResult && (
            <div className="grid gap-6 py-4">
              
              <div className="flex flex-col md:flex-row gap-6 p-4 bg-muted/30 rounded-xl border border-border/50">
                <div className="flex-1 space-y-1">
                  <div className="text-xs text-muted-foreground flex items-center gap-1.5"><User className="h-3 w-3" /> PATIENT</div>
                  <div className="font-medium">{selectedResult.patientName}</div>
                  <div className="text-xs text-muted-foreground">{selectedResult.patientId}</div>
                </div>
                
                <div className="flex-1 space-y-1">
                  <div className="text-xs text-muted-foreground flex items-center gap-1.5"><Stethoscope className="h-3 w-3" /> ORDERING PHYSICIAN</div>
                  <div className="font-medium">{selectedResult.doctor}</div>
                  <div className="text-xs text-muted-foreground">Internal Medicine</div>
                </div>
                
                <div className="flex-1 space-y-1">
                  <div className="text-xs text-muted-foreground flex items-center gap-1.5"><Calendar className="h-3 w-3" /> DATES</div>
                  <div className="text-sm">Req: {selectedResult.requestedDate}</div>
                  <div className="text-sm">Res: {selectedResult.resultDate || 'Pending'}</div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-medium flex items-center gap-2 border-b pb-2">
                  <Microscope className="h-4 w-4 text-primary" /> 
                  Test Analysis: {selectedResult.testName}
                </h3>
                
                <div className="grid grid-cols-4 gap-4 text-sm">
                  <div className="font-medium text-muted-foreground col-span-2">Parameter</div>
                  <div className="font-medium text-muted-foreground">Result</div>
                  <div className="font-medium text-muted-foreground">Reference Range</div>
                  
                  <div className="font-medium flex items-center gap-2 col-span-2">
                    {selectedResult.testName}
                  </div>
                  <div>
                    <Badge variant={selectedResult.status === 'Completed' ? 'default' : 'outline'}>
                      {selectedResult.value || 'Pending'}
                    </Badge>
                  </div>
                  <div className="text-muted-foreground">
                    {selectedResult.referenceRange || 'N/A'}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-muted-foreground">Findings & Interpretation</h3>
                  <div className="p-3 bg-muted/50 rounded-lg text-sm border border-border/50 text-foreground">
                    {selectedResult.findings || 'No findings recorded.'}
                  </div>
                </div>
                
                {selectedResult.notes && (
                  <div className="space-y-2">
                    <h3 className="text-sm font-medium text-muted-foreground">Clinical Notes</h3>
                    <div className="p-3 bg-muted/50 rounded-lg text-sm border border-border/50 text-foreground">
                      {selectedResult.notes}
                    </div>
                  </div>
                )}
              </div>

            </div>
          )}
          
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setSelectedResult(null)}>
              Close
            </Button>
            {selectedResult?.status === 'Completed' && (
              <Button className="gap-2">
                <FileText className="h-4 w-4" />
                Add to Clinical Note
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
