import { toast } from 'sonner';
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserPlus, Filter, Search, MoreHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function PatientsPage() {
  const [search, setSearch] = useState('');
  const { patients, addPatient, deletePatient } = useData();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [newPatient, setNewPatient] = useState({
    name: '',
    dob: '',
    status: 'Pending',
    department: 'General',
    email: '',
    phone: '',
    bloodGroup: 'Unknown'
  });

  const filteredPatients = patients.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase()));

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    addPatient(newPatient);
    setIsRegisterOpen(false);
    setNewPatient({
      name: '', dob: '', status: 'Pending', department: 'General', email: '', phone: '', bloodGroup: 'Unknown'
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Patients</h1>
          <p className="text-muted-foreground text-sm">
            Manage patient records, admissions, and history.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="shadow-sm" onClick={() => toast.success('Filters applied')}>
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
          
          <Dialog open={isRegisterOpen} onOpenChange={setIsRegisterOpen}>
            <DialogTrigger asChild>
              <Button className="shadow-sm">
                <UserPlus className="mr-2 h-4 w-4" />
                Register Patient
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <form onSubmit={handleRegister}>
                <DialogHeader>
                  <DialogTitle>Register Patient</DialogTitle>
                  <DialogDescription>
                    Enter the new patient's details below to create their record.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">Name</Label>
                    <Input id="name" value={newPatient.name} onChange={e => setNewPatient({...newPatient, name: e.target.value})} className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="dob" className="text-right">DOB</Label>
                    <Input id="dob" type="date" value={newPatient.dob} onChange={e => setNewPatient({...newPatient, dob: e.target.value})} className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="email" className="text-right">Email</Label>
                    <Input id="email" type="email" value={newPatient.email} onChange={e => setNewPatient({...newPatient, email: e.target.value})} className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="phone" className="text-right">Phone</Label>
                    <Input id="phone" type="tel" value={newPatient.phone} onChange={e => setNewPatient({...newPatient, phone: e.target.value})} className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="department" className="text-right">Department</Label>
                    <Select value={newPatient.department} onValueChange={(val) => setNewPatient({...newPatient, department: val})}>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="General">General</SelectItem>
                        <SelectItem value="Cardiology">Cardiology</SelectItem>
                        <SelectItem value="Neurology">Neurology</SelectItem>
                        <SelectItem value="Orthopedics">Orthopedics</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Save Patient</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

        </div>
      </div>
      
      <Card className="shadow-sm border-border">
        <CardHeader className="border-b border-border/50 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle>Patient Directory</CardTitle>
              <CardDescription className="mt-1">All registered patients in the system.</CardDescription>
            </div>
            <div className="relative max-w-sm w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by name or ID..." 
                className="pl-9 bg-muted/30 border-border"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-6 text-xs uppercase tracking-wider font-semibold">Patient</TableHead>
                <TableHead className="text-xs uppercase tracking-wider font-semibold hidden sm:table-cell">ID & DOB</TableHead>
                <TableHead className="text-xs uppercase tracking-wider font-semibold">Status</TableHead>
                <TableHead className="text-xs uppercase tracking-wider font-semibold hidden md:table-cell">Department</TableHead>
                <TableHead className="text-xs uppercase tracking-wider font-semibold hidden lg:table-cell">Last Visit</TableHead>
                <TableHead className="pr-6 text-right"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPatients.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                    No patients found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredPatients.map((patient) => (
                  <TableRow 
                    key={patient.id} 
                    className="cursor-pointer hover:bg-muted/30 transition-colors"
                    onClick={(e) => {
                      if ((e.target as HTMLElement).closest('[data-radix-collection-item]')) return;
                      navigate(user?.role === 'doctor' ? `/portal/doctor/patients/${patient.id}` : `/admin/patients/${patient.id}`);
                    }}
                  >
                    <TableCell className="pl-6">
                      <div className="font-medium text-sm text-foreground">{patient.name}</div>
                      <div className="text-xs text-muted-foreground sm:hidden mt-0.5">{patient.id}</div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <div className="text-sm font-medium">{patient.id}</div>
                      <div className="text-xs text-muted-foreground">{patient.dob}</div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={patient.status === 'Admitted' ? 'default' : patient.status === 'Discharged' ? 'secondary' : 'outline'}
                        className={`text-[10px] uppercase font-semibold tracking-wider ${patient.status === 'Admitted' ? 'bg-success/10 text-success hover:bg-success/20 border-transparent' : ''}`}
                      >
                        {patient.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                      {patient.department}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                      {patient.lastVisit}
                    </TableCell>
                    <TableCell className="pr-6 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); navigate(user?.role === 'doctor' ? `/portal/doctor/patients/${patient.id}` : `/admin/patients/${patient.id}`); }}>View Profile</DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); navigate(user?.role === 'doctor' ? `/portal/doctor/patients/${patient.id}` : `/admin/patients/${patient.id}`); }}>Edit Details</DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); toast.info('Clinical records view available in production'); }}>View Chart</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive" onClick={(e) => { 
                            e.stopPropagation(); 
                            deletePatient(patient.id);
                            toast.success(`Patient ${patient.name} discharged.`); 
                          }}>Discharge</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
