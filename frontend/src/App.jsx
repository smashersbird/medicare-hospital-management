import React, { useEffect, useMemo, useState } from 'react'
import {
  Activity, CalendarDays, ChartNoAxesCombined, ChevronDown, ChevronLeft, ChevronRight,
  CircleDollarSign, Clock3, FileText, HeartPulse, LayoutDashboard, Menu, MoreHorizontal,
  Plus, Search, Settings, ShieldCheck, Stethoscope, Users, UserRound, X, Bell,
  ArrowUpRight, ArrowDownRight, Check, Filter, Download, Phone, Mail, MapPin,
  BedDouble, ClipboardList, CalendarCheck, CircleCheck, CircleAlert
} from 'lucide-react'
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts'

const API = import.meta.env.VITE_API_BASE_URL || ''
const money = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n || 0)
const initials = name => (name || '?').split(' ').filter(Boolean).slice(0,2).map(x => x[0]).join('').toUpperCase()
const dateLabel = value => value ? new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }) : '—'

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  })
  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || `Request failed (${response.status})`)
  }
  if (response.status === 204) return null
  return response.json()
}

const navItems = [
  { label:'Overview', icon:LayoutDashboard },
  { label:'Patients', icon:Users },
  { label:'Doctors', icon:Stethoscope },
  { label:'Appointments', icon:CalendarDays },
  { label:'Billing', icon:CircleDollarSign }
]

function Avatar({ name, color='blue', small=false }) {
  return <div className={`avatar ${color} ${small ? 'avatar-small' : ''}`}>{initials(name)}</div>
}

function Status({ value }) {
  const v = (value || 'Pending').toLowerCase()
  const cls = v.includes('paid') || v.includes('confirmed') || v.includes('available') ? 'success'
    : v.includes('progress') || v.includes('checked') ? 'info'
    : v.includes('leave') || v.includes('pending') ? 'warning'
    : 'neutral'
  return <span className={`status ${cls}`}><i />{value || 'Pending'}</span>
}

function Modal({ title, onClose, children }) {
  return <div className="modal-backdrop" onMouseDown={onClose}>
    <div className="modal" onMouseDown={e => e.stopPropagation()}>
      <div className="modal-head"><div><span className="eyebrow">MEDICARE WORKSPACE</span><h2>{title}</h2></div><button className="icon-button" onClick={onClose}><X size={19}/></button></div>
      {children}
    </div>
  </div>
}

function App() {
  const [page, setPage] = useState('Overview')
  const [mobileNav, setMobileNav] = useState(false)
  const [hospital, setHospital] = useState(null)
  const [dashboard, setDashboard] = useState(null)
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])
  const [appointments, setAppointments] = useState([])
  const [billing, setBilling] = useState([])
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')

  async function loadAll() {
    setError('')
    try {
      const [h,d,p,doc,a,b] = await Promise.all([
        request('/api/hospital'), request('/api/dashboard'), request('/api/patients'),
        request('/api/doctors'), request('/api/appointments'), request('/api/billing')
      ])
      setHospital(h); setDashboard(d); setPatients(p); setDoctors(doc); setAppointments(a); setBilling(b)
    } catch (e) { setError('Could not connect to the backend. Start Spring Boot on port 8081. ' + e.message) }
  }
  useEffect(() => { loadAll() }, [])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2800)
    return () => clearTimeout(t)
  }, [toast])

  const filteredPatients = useMemo(() => patients.filter(p => `${p.name} ${p.email} ${p.condition}`.toLowerCase().includes(search.toLowerCase())), [patients, search])
  const filteredDoctors = useMemo(() => doctors.filter(d => `${d.name} ${d.specialty}`.toLowerCase().includes(search.toLowerCase())), [doctors, search])
  const filteredAppointments = useMemo(() => appointments.filter(a => `${a.patientName} ${a.doctorName} ${a.department}`.toLowerCase().includes(search.toLowerCase())), [appointments, search])
  const filteredBilling = useMemo(() => billing.filter(b => `${b.patientName} ${b.invoiceNumber} ${b.service}`.toLowerCase().includes(search.toLowerCase())), [billing, search])

  async function saveRecord(type, data, id) {
    setBusy(true)
    try {
      const path = `/api/${type}${id ? `/${id}` : ''}`
      await request(path, { method: id ? 'PUT' : 'POST', body: JSON.stringify(data) })
      await loadAll()
      setModal(null)
      setToast(id ? 'Record updated successfully' : 'New record created successfully')
    } catch (e) { setError(e.message) }
    finally { setBusy(false) }
  }
  async function deleteRecord(type, id) {
    if (!window.confirm('Are you sure you want to delete this record?')) return
    try { await request(`/api/${type}/${id}`, { method:'DELETE' }); await loadAll(); setToast('Record deleted') }
    catch (e) { setError(e.message) }
  }

  const openCreate = type => setModal({ type, record:null })
  const openEdit = (type, record) => setModal({ type, record })

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
      <div className="brand">
        <div className="brand-mark"><HeartPulse size={23}/></div>
        <div><strong>MediCare</strong><span>HOSPITAL MANAGEMENT</span></div>
        <button className="mobile-close icon-button" onClick={() => setMobileNav(false)}><X size={18}/></button>
      </div>
      <div className="side-label">WORKSPACE</div>
      <nav>{navItems.map(item => <button key={item.label} className={`nav-item ${page===item.label?'active':''}`} onClick={() => {setPage(item.label);setSearch('');setMobileNav(false)}}><item.icon size={18}/><span>{item.label}</span>{item.label==='Appointments' && <b>{appointments.length}</b>}</button>)}</nav>
      <div className="side-label management-label">MANAGEMENT</div>
      <button className="nav-item" onClick={() => setToast('Reports module is a demo placeholder')}><ChartNoAxesCombined size={18}/><span>Reports & Analytics</span></button>
      <button className="nav-item" onClick={() => setToast('Settings module is a demo placeholder')}><Settings size={18}/><span>Settings</span></button>
      <div className="sidebar-bottom">
        <div className="support-card">
          <div className="support-icon"><ShieldCheck size={18}/></div>
          <strong>Care, connected.</strong>
          <p>One workspace for better hospital operations.</p>
        </div>
        <div className="profile-mini"><Avatar name="MediCare Admin" color="violet" small/><div><strong>Hospital Admin</strong><span>Administrator</span></div><MoreHorizontal size={18}/></div>
      </div>
    </aside>

    <main className="main-area">
      <header className="topbar">
        <div className="top-left"><button className="mobile-menu icon-button" onClick={() => setMobileNav(true)}><Menu size={21}/></button><div className="breadcrumb">Workspace <span>/</span> <b>{page}</b></div></div>
        <div className="top-actions">
          <div className="top-date"><CalendarDays size={15}/>{new Date().toLocaleDateString('en-IN',{weekday:'short',day:'2-digit',month:'short'})}</div>
          <button className="notification icon-button" onClick={() => setToast('You are all caught up')}><Bell size={19}/><i/></button>
          <Avatar name="Hospital Admin" color="violet" small/>
        </div>
      </header>

      <div className="content">
        {error && <div className="alert-error"><CircleAlert size={18}/><span>{error}</span><button onClick={() => setError('')}><X size={16}/></button></div>}
        {page === 'Overview' && <Overview hospital={hospital} dashboard={dashboard} appointments={appointments} doctors={doctors} onNavigate={setPage} />}
        {page === 'Patients' && <DataPage title="Patients" subtitle="Manage patient profiles and medical information." icon={Users} count={patients.length} search={search} setSearch={setSearch} onAdd={() => openCreate('patients')} addLabel="Add patient">
          <PatientTable rows={filteredPatients} onEdit={r=>openEdit('patients',r)} onDelete={id=>deleteRecord('patients',id)}/>
        </DataPage>}
        {page === 'Doctors' && <DataPage title="Doctors" subtitle="Your hospital's clinical team and availability." icon={Stethoscope} count={doctors.length} search={search} setSearch={setSearch} onAdd={() => openCreate('doctors')} addLabel="Add doctor">
          <DoctorGrid rows={filteredDoctors} onEdit={r=>openEdit('doctors',r)} onDelete={id=>deleteRecord('doctors',id)}/>
        </DataPage>}
        {page === 'Appointments' && <DataPage title="Appointments" subtitle="View and manage patient appointments." icon={CalendarDays} count={appointments.length} search={search} setSearch={setSearch} onAdd={() => openCreate('appointments')} addLabel="New appointment">
          <AppointmentTable rows={filteredAppointments} onEdit={r=>openEdit('appointments',r)} onDelete={id=>deleteRecord('appointments',id)}/>
        </DataPage>}
        {page === 'Billing' && <DataPage title="Billing & invoices" subtitle="Track payments and outstanding invoices." icon={CircleDollarSign} count={billing.length} search={search} setSearch={setSearch} onAdd={() => openCreate('billing')} addLabel="Create invoice">
          <BillingTable rows={filteredBilling} onEdit={r=>openEdit('billing',r)} onDelete={id=>deleteRecord('billing',id)}/>
        </DataPage>}
      </div>
    </main>

    {modal && <RecordModal modal={modal} patients={patients} doctors={doctors} busy={busy} onClose={()=>setModal(null)} onSave={saveRecord}/>}
    {toast && <div className="toast"><CircleCheck size={17}/>{toast}</div>}
  </div>
}

function PageHeading({ eyebrow, title, subtitle, action }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{subtitle}</p></div>{action}</div>
}

function Overview({ hospital, dashboard, appointments, doctors, onNavigate }) {
  const stats = [
    { label:'Total patients', value:dashboard?.totalPatients ?? '—', change:'+12.8%', icon:Users, color:'blue', note:'vs. last month' },
    { label:'Medical specialists', value:dashboard?.totalDoctors ?? '—', change:'+2 new', icon:Stethoscope, color:'violet', note:'this quarter' },
    { label:'Appointments', value:dashboard?.totalAppointments ?? '—', change:'+8.4%', icon:CalendarCheck, color:'orange', note:'vs. last month' },
    { label:'Collected revenue', value:money(dashboard?.paidRevenue), change:'+9.2%', icon:CircleDollarSign, color:'green', note:'paid invoices' }
  ]
  const chartData = [
    {month:'Jan', value:28000},{month:'Feb',value:34000},{month:'Mar',value:31000},
    {month:'Apr',value:42000},{month:'May',value:39000},{month:'Jun',value:51000},
    {month:'Jul',value:47000},{month:'Aug',value:58000},{month:'Sep',value:54000},
    {month:'Oct',value:67000},{month:'Nov',value:63000},{month:'Dec',value:76000}
  ]
  return <>
    <div className="welcome-banner">
      <div className="welcome-copy"><div className="welcome-tag"><span/> HOSPITAL OPERATIONS</div><h1>Good care starts<br/>with a clear view.</h1><p>Welcome back. Here's what's happening at {hospital?.name || 'MediCare City Hospital'} today.</p><button className="welcome-button" onClick={()=>onNavigate('Appointments')}>View appointments <ArrowUpRight size={16}/></button></div>
      <div className="welcome-photo"><img src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1000&q=85" alt="Modern hospital corridor"/><div className="photo-shade"/><div className="photo-caption"><span className="live-dot"/> HOSPITAL STATUS <strong>Operational</strong></div></div>
      <div className="banner-decoration decor-one"/><div className="banner-decoration decor-two"/>
    </div>

    <div className="section-title-row"><div><div className="eyebrow">AT A GLANCE</div><h2>Hospital overview</h2></div><span className="updated-label"><span/> Live workspace data</span></div>
    <div className="stats-grid">{stats.map(s=><div className="stat-card" key={s.label}><div className={`stat-icon ${s.color}`}><s.icon size={19}/></div><div className="stat-label">{s.label}</div><div className="stat-value">{s.value}</div><div className="stat-foot"><span className="trend"><ArrowUpRight size={13}/>{s.change}</span><span>{s.note}</span></div></div>)}</div>

    <div className="overview-grid">
      <section className="panel revenue-panel"><div className="panel-head"><div><div className="eyebrow">FINANCIAL SNAPSHOT</div><h3>Revenue overview</h3></div><button className="select-chip">This year <ChevronDown size={14}/></button></div><div className="revenue-total">{money(dashboard?.paidRevenue)} <span><ArrowUpRight size={14}/> 9.2%</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{top:12,right:8,left:-22,bottom:0}}><defs><linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4f7df3" stopOpacity={0.22}/><stop offset="95%" stopColor="#4f7df3" stopOpacity={0.01}/></linearGradient></defs><CartesianGrid stroke="#edf0f5" vertical={false}/><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill:'#98a1b2',fontSize:11}} dy={10}/><YAxis axisLine={false} tickLine={false} tick={{fill:'#98a1b2',fontSize:10}} tickFormatter={v=>`${v/1000}k`}/><Tooltip formatter={v=>money(v)} contentStyle={{border:'1px solid #edf0f5',borderRadius:12,boxShadow:'0 8px 24px #172b4d12'}}/><Area type="monotone" dataKey="value" stroke="#4f7df3" strokeWidth={2.7} fill="url(#revenueFill)"/></AreaChart></ResponsiveContainer></div></section>
      <section className="panel quick-panel"><div className="panel-head"><div><div className="eyebrow">HOSPITAL PROFILE</div><h3>Facility information</h3></div><div className="profile-icon"><HeartPulse size={19}/></div></div><div className="facility-hero"><img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=85" alt="Hospital exterior"/><div><strong>{hospital?.name || 'MediCare City Hospital'}</strong><span><MapPin size={13}/>{hospital?.address || 'Residency Road, Bengaluru'}</span></div></div><div className="facility-facts"><div><BedDouble size={16}/><span><b>{hospital?.beds || 240}</b> Beds</span></div><div><Activity size={16}/><span><b>{hospital?.departments || 12}</b> Departments</span></div><div><Clock3 size={16}/><span><b>24/7</b> Emergency</span></div></div><div className="facility-contact"><span><Phone size={14}/>{hospital?.phone || '+91 80 4567 8900'}</span><span><Mail size={14}/>{hospital?.email || 'hello@medicare-demo.example'}</span></div></section>
    </div>

    <div className="lower-grid">
      <section className="panel appointments-panel"><div className="panel-head"><div><div className="eyebrow">SCHEDULE</div><h3>Upcoming appointments</h3></div><button className="text-button" onClick={()=>onNavigate('Appointments')}>View all <ArrowUpRight size={14}/></button></div><div className="appointment-list">{appointments.slice(0,5).map(a=><div className="appointment-row" key={a.id}><div className="date-block"><b>{a.appointmentDate ? new Date(`${a.appointmentDate}T00:00:00`).getDate() : '—'}</b><span>{a.appointmentDate ? new Date(`${a.appointmentDate}T00:00:00`).toLocaleDateString('en-US',{month:'short'}) : 'TBD'}</span></div><Avatar name={a.patientName} color={['blue','rose','green','violet'][a.id%4]} small/><div className="appointment-person"><strong>{a.patientName}</strong><span>{a.department} · {a.doctorName}</span></div><div className="appointment-time">{a.appointmentTime?.slice(0,5) || '—'}</div><Status value={a.status}/></div>)}</div></section>
      <section className="panel doctors-panel"><div className="panel-head"><div><div className="eyebrow">OUR TEAM</div><h3>Available specialists</h3></div><button className="text-button" onClick={()=>onNavigate('Doctors')}>All doctors <ArrowUpRight size={14}/></button></div><div className="doctor-mini-list">{doctors.slice(0,4).map(d=><div className="doctor-mini" key={d.id}><Avatar name={d.name} color={d.avatarColor} small/><div><strong>{d.name}</strong><span>{d.specialty}</span></div><Status value={d.availability}/></div>)}</div></section>
    </div>
  </>
}

function DataPage({ title, subtitle, icon:Icon, count, search, setSearch, onAdd, addLabel, children }) {
  return <><PageHeading eyebrow="HOSPITAL DIRECTORY" title={title} subtitle={subtitle} action={<button className="primary-button" onClick={onAdd}><Plus size={17}/>{addLabel}</button>}/><div className="list-toolbar"><div className="list-count"><div className="list-icon"><Icon size={18}/></div><div><strong>{count} records</strong><span>All records in your workspace</span></div></div><div className="toolbar-actions"><div className="search-box"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={`Search ${title.toLowerCase()}...`}/>{search && <button onClick={()=>setSearch('')}><X size={14}/></button>}</div><button className="filter-button" onClick={()=>setSearch('')}><Filter size={15}/> Clear</button></div></div>{children}</>
}

function TableShell({ headers, children }) {
  return <div className="table-card"><div className="table-scroll"><table><thead><tr>{headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{children}</tbody></table></div></div>
}
function RowActions({ onEdit, onDelete }) { return <div className="row-actions"><button onClick={onEdit}>Edit</button><button className="danger-link" onClick={onDelete}>Delete</button></div> }

function PatientTable({ rows, onEdit, onDelete }) {
  return <TableShell headers={['PATIENT','CONTACT','AGE / GENDER','BLOOD GROUP','CONDITION','STATUS','ACTIONS']}>{rows.map(p=><tr key={p.id}><td><div className="table-person"><Avatar name={p.name} color={['blue','rose','green','violet'][p.id%4]} small/><div><strong>{p.name}</strong><span>PT-{String(p.id).padStart(4,'0')}</span></div></div></td><td><div className="contact-cell"><span>{p.email}</span><small>{p.phone}</small></div></td><td>{p.age} yrs · {p.gender}</td><td><span className="blood-pill">{p.bloodGroup}</span></td><td>{p.condition}</td><td><Status value={p.status}/></td><td><RowActions onEdit={()=>onEdit(p)} onDelete={()=>onDelete(p.id)}/></td></tr>)}</TableShell>
}
function DoctorGrid({ rows, onEdit, onDelete }) {
  return <div className="doctor-grid">{rows.map(d=><div className="doctor-card" key={d.id}><div className="doctor-card-top"><Avatar name={d.name} color={d.avatarColor}/><button className="icon-button"><MoreHorizontal size={19}/></button></div><h3>{d.name}</h3><span className="doctor-specialty">{d.specialty}</span><div className="doctor-contact"><span><Mail size={14}/>{d.email}</span><span><Phone size={14}/>{d.phone}</span></div><div className="doctor-card-foot"><Status value={d.availability}/><div className="row-actions"><button onClick={()=>onEdit(d)}>Edit</button><button className="danger-link" onClick={()=>onDelete(d.id)}>Delete</button></div></div></div>)}</div>
}
function AppointmentTable({ rows, onEdit, onDelete }) {
  return <TableShell headers={['PATIENT','DOCTOR','DEPARTMENT','DATE','TIME','STATUS','ACTIONS']}>{rows.map(a=><tr key={a.id}><td><div className="table-person"><Avatar name={a.patientName} small/><div><strong>{a.patientName}</strong><span>PT-{String(a.patientId).padStart(4,'0')}</span></div></div></td><td>{a.doctorName}</td><td>{a.department}</td><td>{dateLabel(a.appointmentDate)}</td><td>{a.appointmentTime?.slice(0,5)}</td><td><Status value={a.status}/></td><td><RowActions onEdit={()=>onEdit(a)} onDelete={()=>onDelete(a.id)}/></td></tr>)}</TableShell>
}
function BillingTable({ rows, onEdit, onDelete }) {
  return <TableShell headers={['INVOICE','PATIENT','SERVICE','DATE','AMOUNT','STATUS','ACTIONS']}>{rows.map(b=><tr key={b.id}><td><strong className="invoice-id">{b.invoiceNumber}</strong></td><td>{b.patientName}</td><td>{b.service}</td><td>{dateLabel(b.invoiceDate)}</td><td><strong>{money(b.amount)}</strong></td><td><Status value={b.status}/></td><td><RowActions onEdit={()=>onEdit(b)} onDelete={()=>onDelete(b.id)}/></td></tr>)}</TableShell>
}

function RecordModal({ modal, patients, doctors, busy, onClose, onSave }) {
  const {type,record} = modal
  const [form,setForm] = useState(record || {})
  const update = (key,value) => setForm(old=>({...old,[key]:value}))
  const field = (label,key,props={}) => <label className="form-field">{label}<input value={form[key] ?? ''} onChange={e=>update(key,e.target.value)} {...props}/></label>
  const select = (label,key,options) => <label className="form-field">{label}<select value={form[key] ?? ''} onChange={e=>update(key,e.target.value)}><option value="">Select {label.toLowerCase()}</option>{options.map(o=><option key={o} value={o}>{o}</option>)}</select></label>
  function submit(e) {
    e.preventDefault()
    let data = {...form}
    if (type==='patients') data.age = Number(data.age)
    if (type==='appointments') { data.patientId=Number(data.patientId); data.doctorId=Number(data.doctorId) }
    if (type==='billing') { data.patientId=Number(data.patientId); data.amount=Number(data.amount) }
    onSave(type,data,record?.id)
  }
  const titleMap={patients:'Patient profile',doctors:'Doctor profile',appointments:'Appointment details',billing:'Invoice details'}
  return <Modal title={`${record?'Edit':'Add'} ${titleMap[type]}`} onClose={onClose}><form className="record-form" onSubmit={submit}>
    {type==='patients' && <><div className="form-grid">{field('Full name','name',{required:true,placeholder:'Patient full name'})}{field('Email address','email',{type:'email',required:true,placeholder:'name@example.test'})}{field('Phone number','phone',{required:true,placeholder:'+91 90000 00000'})}{field('Age','age',{type:'number',min:'0',required:true})}{select('Gender','gender',['Female','Male','Other'])}{select('Blood group','bloodGroup',['A+','A-','B+','B-','AB+','AB-','O+','O-'])}{field('Condition / reason','condition',{placeholder:'General check-up'})}{select('Status','status',['Active','Inactive'])}</div></>}
    {type==='doctors' && <div className="form-grid">{field('Doctor name','name',{required:true})}{field('Specialty','specialty',{required:true})}{field('Email','email',{type:'email',required:true})}{field('Phone','phone')}{select('Availability','availability',['Available','In surgery','On leave'])}{select('Avatar color','avatarColor',['blue','violet','rose','green','amber'])}</div>}
    {type==='appointments' && <div className="form-grid">{<label className="form-field">Patient<select required value={form.patientId??''} onChange={e=>{const p=patients.find(x=>x.id===Number(e.target.value));update('patientId',e.target.value);update('patientName',p?.name||'')}}><option value="">Select patient</option>{patients.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>}<label className="form-field">Doctor<select required value={form.doctorId??''} onChange={e=>{const d=doctors.find(x=>x.id===Number(e.target.value));update('doctorId',e.target.value);update('doctorName',d?.name||'');update('department',d?.specialty||'')}}><option value="">Select doctor</option>{doctors.map(d=><option key={d.id} value={d.id}>{d.name} · {d.specialty}</option>)}</select></label>{field('Department','department',{required:true})}{field('Date','appointmentDate',{type:'date',required:true})}{field('Time','appointmentTime',{type:'time',required:true})}{select('Status','status',['Pending','Confirmed','Checked in','In progress','Completed','Cancelled'])}{field('Reason','reason',{placeholder:'Reason for visit'})}</div>}
    {type==='billing' && <div className="form-grid">{field('Invoice number','invoiceNumber',{required:true})}<label className="form-field">Patient<select required value={form.patientId??''} onChange={e=>{const p=patients.find(x=>x.id===Number(e.target.value));update('patientId',e.target.value);update('patientName',p?.name||'')}}><option value="">Select patient</option>{patients.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>{field('Service','service',{required:true})}{field('Amount (INR)','amount',{type:'number',min:'0',required:true})}{select('Payment status','status',['Paid','Pending','Overdue'])}{field('Invoice date','invoiceDate',{type:'date',required:true})}</div>}
    <div className="form-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button" disabled={busy}>{busy?'Saving...':record?'Save changes':'Create record'}</button></div>
  </form></Modal>
}

export default App
