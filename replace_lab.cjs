const fs = require('fs');

const content = `import React, { useState } from 'react';
import { useData } from '@/contexts/DataContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Plus, Filter, FileText, CheckCircle, Activity, User, Calendar, Microscope, Stethoscope, Edit3 } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

type LabResultData = ReturnType<typeof useData>['labResults'][0];

export default function LaboratoryPage() {
  const { labResults, patients, addLabResult, updateLabResult, addNotification } = useData();
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  
  const [isRequestOpen, setIsRequestOpen] = useState(false);
  const [selectedResult, setSelectedResult] = useState<LabResultData | null>(null);
  
  // Enter result state
  const [isEnterResultOpen, setIsEnterResultOpen] = useState(false);
  const [editingResult, setEditingResult] = useState<Partial<LabResultData> | null>(null);
  
  const [newRequest, setNewRequest] = useState({
    patientId: '',
    testName: '',
    doctor: user?.name || 'Dr. Smith',
    status: 'Pending' as const,
    requestedDate: new Date().toISOString().split('T')[0]
  });

  const filteredResults = labResults
    .filter(r => filter === 'All' || r.status === filter)
    .filter(r => r.patientName.toLowerCase().includes(search.toLowerCase()) || r.testName.toLowerCase().includes(search.toLowerCase()));

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const patient = patients.find(p => p.id === newRequest.patientId);
    if (!patient) return;
    
    addLabResult({
      ...newRequest,
      patientName: patient.name
    });
    setIsRequestOpen(false);
    toast.success('Laboratory request created successfully');
  };

  const handleEnterResult = (result: LabResultData) => {
    setEditingResult({ ...result });
    setIsEnterResultOpen(true);
  };

  const handleSaveResult = (status: 'Processing' | 'Completed') => {
    if (!editingResult || !editingResult.id) return;
    
    const updatedData: Partial<LabResultData> = {
      ...editingResult,
      status,
    };

    if (status === 'Completed') {
      updatedData.resultDate = new Date().toISOString().split('T')[0];
      updatedData.reviewedBy = user?.name;
      
      // Notify doctor
      if (editingResult.doctor) {
        addNotification({
          userId: 'doctor-id', // In a real app we'd map this from doctor name
          title: 'Laboratory Result Available',
          message: \`\${editingResult.testName} results for \${editingResult.patientName} have been finalized.\`,
          link: '/portal/doctor/patients',
        });
      }
      toast.success('Laboratory result finalized and clinician notified');
    } else {
      toast.success('Laboratory result saved as draft');
    }

    updateLabResult(editingResult.id, updatedData);
    setIsEnterResultOpen(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Laboratory</h1>
          <p className="text-muted-foreground text-sm">Manage lab orders, tests, and results.</p>
        </div>
        <div className="flex items-center gap-2">
          
          <Dialog open={isRequestOpen} onOpenChange={setIsRequestOpen}>
            <DialogTrigger asChild>
              <Button className="shadow-sm">
                <Plus className="mr-2 h-4 w-4" />
                New Lab Request
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <form onSubmit={handleRequest}>
                <DialogHeader>
                  <DialogTitle>New Laboratory Request</DialogTitle>
                  <DialogDescription>
                    Create a new test request for a patient.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Patient</Label>
                    <Select value={newRequest.patientId} onValueChange={(val) => setNewRequest({...newRequest, patientId: val})} required>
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
                    <Label className="text-right">Test Name</Label>
                    <Input value={newRequest.testName} onChange={e => setNewRequest({...newRequest, testName: e.target.value})} className="col-span-3" required />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Submit Request</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

        </div>
      </div>

      <Card className="shadow-sm border-border">
        <CardHeader className="border-b border-border/50 pb-4 flex flex-row items-center justify-between">
          <div className="flex items-center gap-4 w-full max-w-md">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tests or patients..."
                className="pl-9 bg-muted/50 border-border"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-[150px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Status</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Processing">Processing</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow>
                <TableHead className="pl-6">Test Info</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Requested</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right pr-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredResults.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    No laboratory requests found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredResults.map((result) => (
                  <TableRow key={result.id}>
                    <TableCell className="pl-6">
                      <div className="font-medium">{result.testName}</div>
                      <div className="text-xs text-muted-foreground">{result.id}</div>
                    </TableCell>
                    <TableCell>
                      <div>{result.patientName}</div>
                      <div className="text-xs text-muted-foreground">{result.doctor}</div>
                    </TableCell>
                    <TableCell>{result.requestedDate}</TableCell>
                    <TableCell>
                      <Badge variant={
                        result.status === 'Completed' ? 'default' :
                        result.status === 'Processing' ? 'secondary' : 'outline'
                      }>
                        {result.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      {result.status !== 'Completed' ? (
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleEnterResult(result)}>
                            <Edit3 className="mr-2 h-4 w-4" />
                            Enter Result
                          </Button>
                        </div>
                      ) : (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => setSelectedResult(result)}
                          aria-label={\`View laboratory result for \${result.patientName}\`}
                        >
                          <FileText className="mr-2 h-4 w-4" />
                          View Result
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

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
                Print Report
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Enter Result Dialog (Edit Mode) */}
      <Dialog open={isEnterResultOpen} onOpenChange={(open) => !open && setIsEnterResultOpen(false)}>
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Microscope className="h-5 w-5 text-primary" />
              Enter Laboratory Result
            </DialogTitle>
            <DialogDescription>
              {editingResult?.id} — {editingResult?.testName} for {editingResult?.patientName}
            </DialogDescription>
          </DialogHeader>
          
          {editingResult && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Observed Value</Label>
                  <Input 
                    value={editingResult.value || ''} 
                    onChange={e => setEditingResult({...editingResult, value: e.target.value})} 
                    placeholder="e.g. 14.5"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Reference Range</Label>
                  <Input 
                    value={editingResult.referenceRange || ''} 
                    onChange={e => setEditingResult({...editingResult, referenceRange: e.target.value})} 
                    placeholder="e.g. 13.5 - 17.5"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Findings & Interpretation</Label>
                <Textarea 
                  value={editingResult.findings || ''} 
                  onChange={e => setEditingResult({...editingResult, findings: e.target.value})} 
                  placeholder="Enter interpretation of the results..."
                  className="h-24"
                />
              </div>
              <div className="space-y-2">
                <Label>Internal Lab Notes</Label>
                <Textarea 
                  value={editingResult.notes || ''} 
                  onChange={e => setEditingResult({...editingResult, notes: e.target.value})} 
                  placeholder="Notes (optional)..."
                  className="h-20"
                />
              </div>
            </div>
          )}
          
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setIsEnterResultOpen(false)}>
              Cancel
            </Button>
            <Button variant="secondary" onClick={() => handleSaveResult('Processing')}>
              Save Draft
            </Button>
            <Button onClick={() => handleSaveResult('Completed')} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Finalize & Notify Clinician
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
`;

fs.writeFileSync('src/pages/laboratory.tsx', content);
