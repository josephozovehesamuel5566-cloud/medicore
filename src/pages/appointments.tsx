import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CalendarPlus, ChevronLeft, ChevronRight, Clock, MapPin, MoreHorizontal } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'];

export default function AppointmentsPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { appointments, patients, addAppointment } = useData();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [newApt, setNewApt] = useState({
    patientId: '',
    time: '09:00 AM',
    date: new Date().toISOString().split('T')[0],
    duration: '30 min',
    type: 'Consultation',
    doctor: 'Dr. Smith',
    room: 'Room 101',
    status: 'Pending' as const
  });

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    const patient = patients.find(p => p.id === newApt.patientId);
    if (!patient) return;
    
    addAppointment({
      ...newApt,
      patientName: patient.name
    });
    setIsBookingOpen(false);
  };

  const todayStr = currentDate.toISOString().split('T')[0];
  const upcomingAppointments = appointments.filter(a => a.date >= todayStr).sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Appointments</h1>
          <p className="text-muted-foreground text-sm">Schedule and manage patient appointments.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-md border border-border bg-card p-1 shadow-sm">
            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground" onClick={() => {
              const prev = new Date(currentDate);
              prev.setDate(prev.getDate() - 1);
              setCurrentDate(prev);
            }}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium px-3 min-w-[120px] text-center">
              {currentDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground" onClick={() => {
              const next = new Date(currentDate);
              next.setDate(next.getDate() + 1);
              setCurrentDate(next);
            }}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          
          <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
            <DialogTrigger asChild>
              <Button className="shadow-sm">
                <CalendarPlus className="mr-2 h-4 w-4" />
                New Appointment
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <form onSubmit={handleBook}>
                <DialogHeader>
                  <DialogTitle>Book Appointment</DialogTitle>
                  <DialogDescription>
                    Schedule a new patient visit.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Patient</Label>
                    <Select value={newApt.patientId} onValueChange={(val) => setNewApt({...newApt, patientId: val})} required>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select patient" />
                      </SelectTrigger>
                      <SelectContent>
                        {patients.map(p => (
                          <SelectItem key={p.id} value={p.id}>{p.name} ({p.id})</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Date</Label>
                    <Input type="date" value={newApt.date} onChange={e => setNewApt({...newApt, date: e.target.value})} className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Time</Label>
                    <Select value={newApt.time} onValueChange={(val) => setNewApt({...newApt, time: val})}>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map(t => (
                          <SelectItem key={t} value={t}>{t}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Type</Label>
                    <Select value={newApt.type} onValueChange={(val) => setNewApt({...newApt, type: val})}>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Visit type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Consultation">Consultation</SelectItem>
                        <SelectItem value="Checkup">Checkup</SelectItem>
                        <SelectItem value="Follow-up">Follow-up</SelectItem>
                        <SelectItem value="Procedure">Procedure</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Confirm Booking</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

        </div>
      </div>
      
      <div className="grid gap-8 md:grid-cols-7">
        
        {/* Calendar View */}
        <Card className="md:col-span-4 lg:col-span-5 shadow-sm border-border flex flex-col">
          <CardHeader className="border-b border-border/50 pb-4">
            <CardTitle>Schedule</CardTitle>
            <CardDescription className="mt-1">Your daily agenda and time slots.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 p-0 relative h-[600px] overflow-y-auto bg-muted/10">
             <div className="absolute inset-0 p-4 space-y-4">
                {timeSlots.map((time, idx) => {
                  const slots = appointments.filter(a => a.date === currentDate.toISOString().split('T')[0] && a.time === time);
                  return (
                    <div key={time} className="flex gap-4 relative">
                      <div className="w-16 text-right text-xs font-medium text-muted-foreground pt-2 shrink-0">{time}</div>
                      <div className="flex-1 border-t border-border/50 min-h-[60px] relative">
                        {slots.map((slot, sIdx) => (
                          <div 
                            key={slot.id}
                            className={`absolute left-0 right-4 rounded-md p-3 flex flex-col gap-1 z-10 cursor-pointer transition-colors shadow-sm ${
                              slot.status === 'Confirmed' ? 'bg-primary/10 border border-primary/20 hover:bg-primary/20' :
                              slot.status === 'Completed' ? 'bg-success/10 border border-success/20 hover:bg-success/20' :
                              'bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20'
                            }`}
                            style={{ top: `${(sIdx * 60) + 8}px` }}
                            onClick={() => {
                              if (user?.role === 'patient') return;
                              navigate(user?.role === 'doctor' ? `/portal/doctor/patients/${slot.patientId}` : `/admin/patients/${slot.patientId}`)
                            }}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-sm text-foreground">{slot.patientName}</span>
                              <Badge variant="outline" className="text-[10px] bg-background">{slot.duration}</Badge>
                            </div>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3" /> {slot.room} • {slot.type}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
             </div>
          </CardContent>
        </Card>
        
        {/* Upcoming List */}
        <Card className="md:col-span-3 lg:col-span-2 shadow-sm border-border flex flex-col">
          <CardHeader className="border-b border-border/50 pb-4">
            <CardTitle>Upcoming</CardTitle>
            <CardDescription className="mt-1">Future appointments</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 p-0 overflow-y-auto">
             <div className="divide-y divide-border/50">
               {upcomingAppointments.length === 0 && (
                 <div className="p-8 text-center text-muted-foreground text-sm">No upcoming appointments.</div>
               )}
               {upcomingAppointments.map((apt) => (
                 <div 
                  key={apt.id} 
                  className="p-4 hover:bg-muted/30 transition-colors cursor-pointer group flex flex-col gap-3"
                  onClick={() => {
                    if (user?.role === 'patient') return;
                    navigate(user?.role === 'doctor' ? `/portal/doctor/patients/${apt.patientId}` : `/admin/patients/${apt.patientId}`)
                  }}
                 >
                   <div className="flex items-start justify-between gap-2">
                     <div className="flex items-center gap-3">
                       <Avatar className="h-9 w-9 border border-border/50">
                         <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">
                           {apt.patientName.substring(0, 2).toUpperCase()}
                         </AvatarFallback>
                       </Avatar>
                       <div className="flex flex-col">
                         <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{apt.patientName}</span>
                         <span className="text-xs text-muted-foreground">{apt.type}</span>
                       </div>
                     </div>
                     <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground"
                      onClick={(e) => { 
                        e.stopPropagation(); 
                        toast.success(`Action for ${apt.patientName} selected.`); 
                      }}
                     >
                        <MoreHorizontal className="h-4 w-4" />
                     </Button>
                   </div>
                   
                   <div className="flex items-center justify-between text-xs">
                     <div className="flex items-center gap-3 text-muted-foreground">
                       <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {apt.date} {apt.time}</span>
                     </div>
                     <Badge 
                        variant="outline" 
                        className={`text-[9px] uppercase font-semibold tracking-wider border-transparent ${
                          apt.status === 'Confirmed' ? 'bg-primary/10 text-primary' : 
                          apt.status === 'Pending' ? 'bg-warning/10 text-warning' : 
                          'bg-muted text-muted-foreground'
                        }`}
                      >
                        {apt.status}
                      </Badge>
                   </div>
                 </div>
               ))}
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
