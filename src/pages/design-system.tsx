import * as React from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import { Tooltip as UITooltip, TooltipContent as UITooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { EmptyState, ErrorState } from "@/components/ui/empty-state"
import { toast } from "sonner"
import { AlertCircle, FileWarning, Info, CheckCircle2 } from "lucide-react"
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, BarChart, Bar, LineChart, Line } from "recharts"

const chartData = [
  { name: "Mon", vitals: 120, baseline: 110 },
  { name: "Tue", vitals: 132, baseline: 110 },
  { name: "Wed", vitals: 101, baseline: 110 },
  { name: "Thu", vitals: 134, baseline: 110 },
  { name: "Fri", vitals: 90, baseline: 110 },
  { name: "Sat", vitals: 130, baseline: 110 },
  { name: "Sun", vitals: 140, baseline: 110 },
]

export default function DesignSystem() {
  const [theme, setTheme] = React.useState<"light" | "dark">("light")

  React.useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [theme])

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
      <div className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <h1 className="text-xl font-bold tracking-tight">MediCore HMS Design System</h1>
          <div className="flex items-center gap-4">
            <Label htmlFor="theme-toggle" className="sr-only">Toggle Theme</Label>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Light</span>
              <Switch 
                id="theme-toggle" 
                checked={theme === "dark"}
                onCheckedChange={(c) => setTheme(c ? "dark" : "light")}
              />
              <span className="text-sm font-medium">Dark</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto space-y-24 px-4 py-12 sm:px-6 lg:px-8">
        
        {/* Typography */}
        <section className="space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-3xl font-semibold tracking-tight">Typography</h2>
            <p className="text-muted-foreground mt-2">Inter - The primary font family for MediCore HMS.</p>
          </div>
          <div className="grid gap-8 rounded-xl border p-8 bg-surface">
            <div>
              <div className="text-[12px] text-muted-foreground mb-1">Display (48px / 60px)</div>
              <h1 className="text-5xl font-bold tracking-tighter">Clinical Excellence</h1>
            </div>
            <div>
              <div className="text-[12px] text-muted-foreground mb-1">H1 (36px / 44px)</div>
              <h1 className="text-4xl font-bold tracking-tight">Patient Dashboard</h1>
            </div>
            <div>
              <div className="text-[12px] text-muted-foreground mb-1">H2 (30px / 38px)</div>
              <h2 className="text-3xl font-semibold tracking-tight">Vital Signs</h2>
            </div>
            <div>
              <div className="text-[12px] text-muted-foreground mb-1">H3 (24px / 32px)</div>
              <h3 className="text-2xl font-semibold tracking-tight">Lab Results</h3>
            </div>
            <div>
              <div className="text-[12px] text-muted-foreground mb-1">H4 (20px / 28px)</div>
              <h4 className="text-xl font-semibold tracking-tight">Current Medications</h4>
            </div>
            <div>
              <div className="text-[12px] text-muted-foreground mb-1">H5 (16px / 24px)</div>
              <h5 className="text-base font-semibold tracking-tight">Patient History</h5>
            </div>
            <div>
              <div className="text-[12px] text-muted-foreground mb-1">Body Large (18px / 28px)</div>
              <p className="text-lg">The patient reported feeling mild discomfort in the lower abdomen during the night.</p>
            </div>
            <div>
              <div className="text-[12px] text-muted-foreground mb-1">Body Default (16px / 24px)</div>
              <p className="text-base">Please review the attached blood panel before prescribing the new medication.</p>
            </div>
            <div>
              <div className="text-[12px] text-muted-foreground mb-1">Body Small (14px / 20px)</div>
              <p className="text-sm">Last updated: 2 hours ago by Dr. Sarah Chen</p>
            </div>
            <div>
              <div className="text-[12px] text-muted-foreground mb-1">Caption / Label (12px / 16px)</div>
              <p className="text-xs font-medium text-muted-foreground">REQUIRED FIELD</p>
            </div>
          </div>
        </section>

        {/* Colors */}
        <section className="space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-3xl font-semibold tracking-tight">Colors</h2>
            <p className="text-muted-foreground mt-2">Semantic color palette for light and dark modes.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <ColorSwatch label="Primary" bgClass="bg-primary" textClass="text-primary-foreground" />
            <ColorSwatch label="Secondary" bgClass="bg-secondary" textClass="text-secondary-foreground" />
            <ColorSwatch label="Accent" bgClass="bg-accent" textClass="text-accent-foreground" />
            <ColorSwatch label="Success" bgClass="bg-success" textClass="text-success-foreground" />
            <ColorSwatch label="Warning" bgClass="bg-warning" textClass="text-warning-foreground" />
            <ColorSwatch label="Danger" bgClass="bg-destructive" textClass="text-destructive-foreground" />
            <ColorSwatch label="Info" bgClass="bg-info" textClass="text-info-foreground" />
            
            <ColorSwatch label="Background" bgClass="bg-background" textClass="text-foreground border border-border" />
            <ColorSwatch label="Surface" bgClass="bg-surface" textClass="text-foreground border border-border" />
            <ColorSwatch label="Muted" bgClass="bg-muted" textClass="text-muted-foreground border border-border" />
            <ColorSwatch label="Border" bgClass="bg-border" textClass="text-foreground" />
          </div>
        </section>

        {/* Buttons */}
        <section className="space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-3xl font-semibold tracking-tight">Buttons</h2>
            <p className="text-muted-foreground mt-2">Interactive elements for user actions.</p>
          </div>
          <div className="flex flex-wrap gap-4 items-end rounded-xl border p-8 bg-surface">
            <div className="flex flex-col gap-2">
              <Label>Primary</Label>
              <Button>Save Changes</Button>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Secondary</Label>
              <Button variant="secondary">Cancel</Button>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Outline</Label>
              <Button variant="outline">Print Records</Button>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Ghost</Label>
              <Button variant="ghost">View Details</Button>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Success</Label>
              <Button variant="success">Discharge Patient</Button>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Destructive</Label>
              <Button variant="destructive">Delete Record</Button>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Link</Label>
              <Button variant="link">Read Documentation</Button>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Loading</Label>
              <Button loading>Processing</Button>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Disabled</Label>
              <Button disabled>Not Allowed</Button>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Icon</Label>
              <Button variant="outline" size="icon"><Info className="h-4 w-4" /></Button>
            </div>
          </div>
        </section>

        {/* Badges */}
        <section className="space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-3xl font-semibold tracking-tight">Badges</h2>
            <p className="text-muted-foreground mt-2">Status indicators for records and workflows.</p>
          </div>
          <div className="flex flex-wrap gap-4 rounded-xl border p-8 bg-surface">
            <Badge>Active</Badge>
            <Badge variant="secondary">Draft</Badge>
            <Badge variant="outline">Archived</Badge>
            <Badge variant="success">Completed</Badge>
            <Badge variant="warning">Pending Review</Badge>
            <Badge variant="destructive">Emergency</Badge>
            <Badge variant="info">New Update</Badge>
          </div>
        </section>

        {/* Forms */}
        <section className="space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-3xl font-semibold tracking-tight">Forms & Inputs</h2>
            <p className="text-muted-foreground mt-2">Data entry components.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 rounded-xl border p-8 bg-surface">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="patient-name">Patient Name</Label>
                <Input id="patient-name" placeholder="e.g. John Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="error-input" className="text-destructive">Invalid Input</Label>
                <Input id="error-input" error defaultValue="Invalid Data" />
                <p className="text-xs text-destructive">This field is required and must be valid.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="disabled-input">Disabled Input</Label>
                <Input id="disabled-input" disabled placeholder="Cannot edit this" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Clinical Notes</Label>
                <Textarea id="notes" placeholder="Enter observation notes here..." />
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="space-y-3">
                <Label>Department (Select)</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cardiology">Cardiology</SelectItem>
                    <SelectItem value="neurology">Neurology</SelectItem>
                    <SelectItem value="pediatrics">Pediatrics</SelectItem>
                    <SelectItem value="oncology">Oncology</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label>Allergies (Checkbox)</Label>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="penicillin" />
                    <Label htmlFor="penicillin" className="font-normal">Penicillin</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="latex" />
                    <Label htmlFor="latex" className="font-normal">Latex</Label>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Priority (Radio)</Label>
                <RadioGroup defaultValue="routine">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="routine" id="routine" />
                    <Label htmlFor="routine" className="font-normal">Routine</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="urgent" id="urgent" />
                    <Label htmlFor="urgent" className="font-normal">Urgent</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="flex items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5">
                  <Label className="text-base">Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive alerts when lab results are ready.</p>
                </div>
                <Switch />
              </div>
            </div>
          </div>
        </section>

        {/* Cards & Data Display */}
        <section className="space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-3xl font-semibold tracking-tight">Cards & Avatars</h2>
            <p className="text-muted-foreground mt-2">Information grouping and user representations.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Patient Details</CardTitle>
                <CardDescription>Demographics and contact info.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-sm">John Doe</p>
                    <p className="text-xs text-muted-foreground">DOB: 12/04/1980</p>
                  </div>
                </div>
                <div className="text-sm space-y-1">
                  <p><span className="text-muted-foreground">MRN:</span> 987654321</p>
                  <p><span className="text-muted-foreground">Phone:</span> (555) 123-4567</p>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">View Full Profile</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Heart Rate</CardTitle>
                  <Badge variant="warning">Elevated</Badge>
                </div>
                <CardDescription>Latest reading taken 5m ago.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold">110 <span className="text-lg text-muted-foreground font-normal">bpm</span></div>
              </CardContent>
              <CardFooter>
                <Button variant="ghost" className="w-full text-primary">View History</Button>
              </CardFooter>
            </Card>

            <Card className="bg-primary text-primary-foreground border-transparent">
              <CardHeader>
                <CardTitle className="text-primary-foreground">Dr. Sarah Chen</CardTitle>
                <CardDescription className="text-primary-foreground/80">On Call - Cardiology</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm">Available for urgent consults until 18:00.</p>
              </CardContent>
              <CardFooter>
                <Button variant="secondary" className="w-full">Page Doctor</Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* Feedback */}
        <section className="space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-3xl font-semibold tracking-tight">Feedback & Alerts</h2>
            <p className="text-muted-foreground mt-2">Communicating status and errors to users.</p>
          </div>
          <div className="grid gap-6 rounded-xl border p-8 bg-surface">
            
            <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>System Update</AlertTitle>
              <AlertDescription>The lab result system will be down for maintenance from 2AM to 4AM EST.</AlertDescription>
            </Alert>
            
            <Alert variant="warning">
              <FileWarning className="h-4 w-4" />
              <AlertTitle>Missing Information</AlertTitle>
              <AlertDescription>Patient insurance details are incomplete. Please update before discharge.</AlertDescription>
            </Alert>
            
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Critical Error</AlertTitle>
              <AlertDescription>Failed to save the prescription. Please verify the network connection and try again.</AlertDescription>
            </Alert>
            
            <Alert variant="success">
              <CheckCircle2 className="h-4 w-4" />
              <AlertTitle>Action Successful</AlertTitle>
              <AlertDescription>Discharge summary has been generated and sent to the primary care physician.</AlertDescription>
            </Alert>

            <div className="flex gap-4 pt-4 border-t mt-4">
              <Button 
                onClick={() => toast.success("Patient record updated successfully.")}
                variant="outline"
              >
                Trigger Success Toast
              </Button>
              <Button 
                onClick={() => toast.error("Failed to connect to imaging server.")}
                variant="outline"
              >
                Trigger Error Toast
              </Button>
            </div>
          </div>
        </section>

        {/* Interactive & Complex */}
        <section className="space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-3xl font-semibold tracking-tight">Interactive Components</h2>
            <p className="text-muted-foreground mt-2">Tabs, Dialogs, Tooltips, and Tables.</p>
          </div>
          <div className="grid gap-8 rounded-xl border p-8 bg-surface">
            
            <div className="space-y-4 border p-4 rounded-lg">
              <h3 className="font-semibold">Tabs</h3>
              <Tabs defaultValue="clinical" className="w-full max-w-md">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="clinical">Clinical</TabsTrigger>
                  <TabsTrigger value="billing">Billing</TabsTrigger>
                </TabsList>
                <TabsContent value="clinical" className="p-4 border rounded-md mt-2">
                  <p className="text-sm text-muted-foreground">Clinical history and notes appear here.</p>
                </TabsContent>
                <TabsContent value="billing" className="p-4 border rounded-md mt-2">
                  <p className="text-sm text-muted-foreground">Invoices and insurance details appear here.</p>
                </TabsContent>
              </Tabs>
            </div>

            <div className="space-y-4 border p-4 rounded-lg flex items-center gap-6">
              <div>
                <h3 className="font-semibold mb-4">Dialog</h3>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>Review Prescription</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Confirm Prescription</DialogTitle>
                      <DialogDescription>
                        You are about to prescribe Amoxicillin 500mg. Please review patient allergies.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                      <Alert variant="warning" className="mb-0">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Allergy Warning</AlertTitle>
                        <AlertDescription>Patient has a reported mild reaction to penicillin.</AlertDescription>
                      </Alert>
                    </div>
                    <DialogFooter>
                      <Button variant="outline">Cancel</Button>
                      <Button variant="destructive">Override & Prescribe</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Tooltip</h3>
                <TooltipProvider>
                  <UITooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="icon">
                        <AlertCircle className="h-4 w-4" />
                        <span className="sr-only">Warning Info</span>
                      </Button>
                    </TooltipTrigger>
                    <UITooltipContent>
                      <p>Patient has high blood pressure</p>
                    </UITooltipContent>
                  </UITooltip>
                </TooltipProvider>
              </div>
            </div>

            <div className="space-y-4 border p-4 rounded-lg overflow-x-auto">
              <h3 className="font-semibold">Data Table</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Time</TableHead>
                    <TableHead>Reading</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">10:00 AM</TableCell>
                    <TableCell>Blood Pressure</TableCell>
                    <TableCell>120/80</TableCell>
                    <TableCell><Badge variant="success">Normal</Badge></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">14:30 PM</TableCell>
                    <TableCell>Temperature</TableCell>
                    <TableCell>38.5°C</TableCell>
                    <TableCell><Badge variant="warning">Fever</Badge></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">18:15 PM</TableCell>
                    <TableCell>Heart Rate</TableCell>
                    <TableCell>115 bpm</TableCell>
                    <TableCell><Badge variant="destructive">High</Badge></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

          </div>
        </section>

        {/* States */}
        <section className="space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-3xl font-semibold tracking-tight">Empty, Loading & Error States</h2>
            <p className="text-muted-foreground mt-2">Handling non-ideal states gracefully.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            
            <div className="space-y-4">
              <h3 className="font-semibold text-sm uppercase text-muted-foreground tracking-wider">Empty State</h3>
              <EmptyState 
                title="No Lab Results" 
                description="There are currently no laboratory results available for this patient."
                action={{ label: "Order Test", onClick: () => {} }}
                className="bg-surface"
              />
            </div>
            
            <div className="space-y-4">
              <h3 className="font-semibold text-sm uppercase text-muted-foreground tracking-wider">Error State</h3>
              <ErrorState 
                title="Failed to Load Vitals"
                description="We couldn't retrieve the latest vital signs from the monitoring server."
                action={{ label: "Retry Connection", onClick: () => {} }}
                className="bg-surface"
              />
            </div>

            <div className="space-y-4 md:col-span-2">
              <h3 className="font-semibold text-sm uppercase text-muted-foreground tracking-wider">Loading Skeleton</h3>
              <div className="p-6 rounded-xl border bg-surface space-y-4">
                <div className="flex items-center space-x-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                  </div>
                </div>
                <Skeleton className="h-[125px] w-full rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/5" />
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Charts */}
        <section className="space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-3xl font-semibold tracking-tight">Data Visualization Foundation</h2>
            <p className="text-muted-foreground mt-2">Visual language for charting and clinical metrics.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            
            <Card>
              <CardHeader>
                <CardTitle>Area Chart (Trend)</CardTitle>
                <CardDescription>Smooth transitions for continuous data.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[250px] w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorVitals" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border-subtle)" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: "var(--color-popover)", borderRadius: "8px", border: "1px solid var(--color-border)", color: "var(--color-popover-foreground)", boxShadow: "var(--shadow-md)" }}
                        itemStyle={{ color: "var(--color-foreground)" }}
                      />
                      <Area type="monotone" dataKey="vitals" stroke="var(--color-primary)" strokeWidth={2} fillOpacity={1} fill="url(#colorVitals)" />
                      <Area type="monotone" dataKey="baseline" stroke="var(--color-muted-foreground)" strokeDasharray="4 4" strokeWidth={2} fill="none" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Bar Chart (Comparison)</CardTitle>
                <CardDescription>Discrete category comparisons.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[250px] w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border-subtle)" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: "var(--color-popover)", borderRadius: "8px", border: "1px solid var(--color-border)", color: "var(--color-popover-foreground)", boxShadow: "var(--shadow-md)" }}
                        cursor={{ fill: "var(--color-muted)", opacity: 0.4 }}
                      />
                      <Bar dataKey="vitals" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

          </div>
        </section>

      </div>
    </div>
  )
}

function ColorSwatch({ label, bgClass, textClass }: { label: string, bgClass: string, textClass: string }) {
  return (
    <div className={`rounded-xl overflow-hidden shadow-sm flex flex-col ${bgClass} ${textClass}`}>
      <div className="p-4 h-24 flex items-end">
        <span className="font-semibold">{label}</span>
      </div>
    </div>
  )
}
