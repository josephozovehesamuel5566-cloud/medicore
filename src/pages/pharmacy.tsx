import React, { useState } from 'react';
import { useData } from '@/contexts/DataContext';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Plus, Filter, Pill } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function PharmacyPage() {
  const { pharmacyItems, prescriptions, dispensePrescription } = useData();
  const [search, setSearch] = useState('');
  
  const filteredInventory = pharmacyItems.filter(i => i.name.toLowerCase().includes(search.toLowerCase()));
  const filteredPrescriptions = prescriptions.filter(p => p.patientName.toLowerCase().includes(search.toLowerCase()) || p.medication.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Pharmacy</h1>
          <p className="text-muted-foreground text-sm">Manage prescriptions, dispensing, and inventory.</p>
        </div>
      </div>

      <Tabs defaultValue="prescriptions" className="w-full">
        <TabsList className="w-full justify-start border-b rounded-none h-12 bg-transparent p-0 mb-6">
          <TabsTrigger value="prescriptions" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-6">
            Prescriptions
          </TabsTrigger>
          <TabsTrigger value="inventory" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-6">
            Inventory
          </TabsTrigger>
        </TabsList>

        <TabsContent value="prescriptions">
          <Card className="shadow-sm border-border">
            <CardHeader className="border-b border-border/50 pb-4 flex flex-row items-center justify-between">
              <div className="relative w-full max-w-md">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search prescriptions..."
                  className="pl-9 bg-muted/50 border-border"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/30">
                  <TableRow>
                    <TableHead className="pl-6">Patient</TableHead>
                    <TableHead>Medication & Dosage</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right pr-6">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPrescriptions.map((px) => (
                    <TableRow key={px.id}>
                      <TableCell className="pl-6">
                        <div className="font-medium">{px.patientName}</div>
                        <div className="text-xs text-muted-foreground">{px.id}</div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{px.medication}</div>
                        <div className="text-xs text-muted-foreground">{px.dosage}</div>
                      </TableCell>
                      <TableCell>{px.date}</TableCell>
                      <TableCell>
                        <Badge variant={px.status === 'Dispensed' ? 'default' : 'outline'}>{px.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right pr-6">
                        {px.status === 'Pending' && (
                          <Button size="sm" onClick={() => dispensePrescription(px.id)}>Dispense</Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory">
          <Card className="shadow-sm border-border">
            <CardHeader className="border-b border-border/50 pb-4 flex flex-row items-center justify-between">
              <div className="relative w-full max-w-md">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search inventory..."
                  className="pl-9 bg-muted/50 border-border"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Button size="sm"><Plus className="mr-2 h-4 w-4"/> Add Item</Button>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/30">
                  <TableRow>
                    <TableHead className="pl-6">Medication</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Stock Level</TableHead>
                    <TableHead>Price / Unit</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="pl-6">
                        <div className="font-medium">{item.name}</div>
                        <div className="text-xs text-muted-foreground">{item.id}</div>
                      </TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className={item.stock < 100 ? "text-destructive font-medium" : ""}>{item.stock} {item.unit}</span>
                          {item.stock < 100 && <Badge variant="destructive" className="text-[10px]">Low</Badge>}
                        </div>
                      </TableCell>
                      <TableCell>${item.price.toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
