import React, { useState } from 'react';
import { toast } from 'sonner';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, UserIcon, Calendar, FileText, Activity, Droplet, Phone, Mail } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function PatientDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { patients, appointments, updatePatient } = useData();
  
  const patient = patients.find(p => p.id === id);
  const patientAppointments = appointments.filter(a => a.patientId === id);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editForm, setEditForm] = useState(patient || {
    name: '',
    age: 0,
    gender: '',
    bloodGroup: '',
    phone: '',
    email: '',
    address: '',
    department: '',
    status: 'Inpatient'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (patient) {
      updatePatient(patient.id, editForm);
      setIsEditOpen(false);
      toast.success('Patient details updated successfully');
    }
  };

  if (!patient) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-4 pt-20">
        <h2 className="text-2xl font-bold text-foreground">Patient Not Found</h2>
        <p className="text-muted-foreground">The patient with ID {id} does not exist or has been removed.</p>
        <Button onClick={() => navigate(user?.role === 'doctor' ? '/portal/doctor/patients' : '/admin/patients')}>Return to Patients</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(user?.role === 'doctor' ? '/portal/doctor/patients' : '/admin/patients')}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">{patient.name}</h1>
          <p className="text-sm text-muted-foreground">{patient.id} • {patient.department}</p>
        </div>
        <div className="ml-auto flex gap-2">
          <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                Edit Details
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <form onSubmit={handleSave}>
                <DialogHeader>
                  <DialogTitle>Edit Patient Details</DialogTitle>
                  <DialogDescription>
                    Update the personal and contact information for {patient.name}.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Name</Label>
                    <Input value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Phone</Label>
                    <Input value={editForm.phone} onChange={e => setEditForm({...editForm, phone: e.target.value})} className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Email</Label>
                    <Input type="email" value={editForm.email} onChange={e => setEditForm({...editForm, email: e.target.value})} className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Address</Label>
                    <Input value={editForm.address} onChange={e => setEditForm({...editForm, address: e.target.value})} className="col-span-3" required />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Save changes</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
          <Button onClick={() => navigate(user?.role === 'doctor' ? '/portal/doctor/appointments' : '/admin/appointments')}>
            Book Appointment
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Summary Card */}
        <Card className="col-span-1 shadow-sm h-fit">
          <CardHeader>
            <CardTitle className="text-lg">Profile Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col items-center gap-3 border-b border-border/50 pb-6">
              <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <UserIcon className="h-10 w-10" />
              </div>
              <div className="text-center">
                <Badge variant={patient.status === 'Admitted' ? 'destructive' : patient.status === 'Discharged' ? 'secondary' : 'default'} className="mb-2">
                  {patient.status}
                </Badge>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
                <div className="text-sm">
                  <span className="text-muted-foreground block text-xs">Date of Birth</span>
                  {patient.dob}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                <div className="text-sm">
                  <span className="text-muted-foreground block text-xs">Phone</span>
                  {patient.phone}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                <div className="text-sm">
                  <span className="text-muted-foreground block text-xs">Email</span>
                  {patient.email}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Droplet className="h-4 w-4 text-muted-foreground shrink-0" />
                <div className="text-sm">
                  <span className="text-muted-foreground block text-xs">Blood Group</span>
                  {patient.bloodGroup}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Details Tabs */}
        <div className="col-span-1 md:col-span-2">
          <Tabs defaultValue="appointments" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-12 bg-transparent p-0">
              <TabsTrigger value="appointments" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-6">
                Appointments
              </TabsTrigger>
              <TabsTrigger value="records" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-6">
                Medical Records
              </TabsTrigger>
              <TabsTrigger value="lab" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-6">
                Lab Results
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="appointments" className="mt-6 space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium">Appointment History</h3>
              </div>
              
              {patientAppointments.length > 0 ? (
                <div className="space-y-3">
                  {patientAppointments.map(apt => (
                    <Card key={apt.id} className="shadow-sm">
                      <CardContent className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 rounded-full bg-primary/10 flex flex-col items-center justify-center text-primary">
                            <span className="text-xs font-bold">{new Date(apt.date).getDate()}</span>
                            <span className="text-[10px] uppercase">{new Date(apt.date).toLocaleString('default', { month: 'short' })}</span>
                          </div>
                          <div>
                            <p className="font-medium text-sm">{apt.type}</p>
                            <p className="text-xs text-muted-foreground">{apt.doctor} • {apt.time}</p>
                          </div>
                        </div>
                        <Badge variant={apt.status === 'Confirmed' ? 'default' : apt.status === 'Completed' ? 'secondary' : apt.status === 'Cancelled' ? 'destructive' : 'outline'}>
                          {apt.status}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center p-8 border rounded-lg bg-card/50">
                  <p className="text-muted-foreground text-sm">No appointments found for this patient.</p>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="records" className="mt-6">
              <div className="text-center p-8 border rounded-lg bg-card/50">
                <FileText className="h-8 w-8 text-muted-foreground/50 mx-auto mb-3" />
                <h3 className="font-medium text-sm">No Medical Records</h3>
                <p className="text-muted-foreground text-xs mt-1">Clinical notes and diagnoses will appear here.</p>
                <Button variant="outline" size="sm" className="mt-4" onClick={() => toast.info('Clinical records view available in production')}>Add Record</Button>
              </div>
            </TabsContent>

            <TabsContent value="lab" className="mt-6">
              <div className="text-center p-8 border rounded-lg bg-card/50">
                <Activity className="h-8 w-8 text-muted-foreground/50 mx-auto mb-3" />
                <h3 className="font-medium text-sm">No Lab Results</h3>
                <p className="text-muted-foreground text-xs mt-1">Laboratory test results and reports will appear here.</p>
                <Button variant="outline" size="sm" className="mt-4" onClick={() => toast.info('Lab ordering available in production')}>Order Lab Test</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
