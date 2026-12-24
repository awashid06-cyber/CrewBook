import React, { useState } from 'react';
import { LayoutDashboard, Users, CalendarCheck, Wallet, BriefcaseBusiness, ReceiptText, ChartNoAxesCombined, Bell, Settings, Search, Plus, ArrowUpRight, ArrowDownRight, MoreHorizontal, Clock3, Menu, X, ChevronDown, HardHat, CircleHelp } from 'lucide-react';

const nav = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Workers', icon: Users },
  { label: 'Attendance', icon: CalendarCheck },
  { label: 'Payroll', icon: Wallet },
  { label: 'Projects', icon: BriefcaseBusiness },
  { label: 'Expenses', icon: ReceiptText },
  { label: 'Reports', icon: ChartNoAxesCombined },
];
const workers = [
  {name:'Aarav Sharma',role:'Mason',project:'Skyline Residency',status:'Present',initials:'AS',tone:'violet'},
  {name:'Rohan Kumar',role:'Electrician',project:'Metro Phase 2',status:'Present',initials:'RK',tone:'blue'},
  {name:'Imran Khan',role:'Plumber',project:'Skyline Residency',status:'Late',initials:'IK',tone:'amber'},
  {name:'Vikram Singh',role:'Helper',project:'Green Valley',status:'Absent',initials:'VS',tone:'pink'},
  {name:'Sahil Verma',role:'Painter',project:'Metro Phase 2',status:'Present',initials:'SV',tone:'green'},
];
const stats = [
  {label:'Total workers',value:'128',change:'+12.8%',up:true,icon:Users,note:'vs. last month'},
  {label:'Present today',value:'112',change:'+4.2%',up:true,icon:CalendarCheck,note:'87.5% attendance'},
  {label:'Payroll this month',value:'₹8,42,500',change:'−2.4%',up:false,icon:Wallet,note:'vs. last month'},
  {label:'Active projects',value:'08',change:'+2 new',up:true,icon:BriefcaseBusiness,note:'across 3 locations'},
];
export default function App(){
 const [active,setActive]=useState('Overview'); const [mobile,setMobile]=useState(false);
 const [query,setQuery]=useState('');
 const filtered=workers.filter(w=>(w.name+' '+w.role+' '+w.project).toLowerCase().includes(query.toLowerCase()));
 return <div className="app-shell">
  <aside className={`sidebar ${mobile?'open':''}`}>
   <div className="brand"><div className="brand-mark"><HardHat size={21}/></div><div><b>CrewBook</b><span>WORKFORCE OS</span></div><button className="mobile-close" onClick={()=>setMobile(false)}><X size={18}/></button></div>
   <div className="workspace"><div className="workspace-icon">BW</div><div><b>BuildWell Constructions</b><span>Enterprise workspace</span></div><ChevronDown size={15}/></div>
   <p className="nav-caption">WORKSPACE</p>
   <nav>{nav.map(item=><button key={item.label} className={active===item.label?'nav-item active':'nav-item'} onClick={()=>{setActive(item.label);setMobile(false)}}><item.icon size={18}/><span>{item.label}</span>{item.label==='Workers'&&<em>128</em>}</button>)}</nav>
   <p className="nav-caption tools-caption">PREFERENCES</p>
   <button className="nav-item" onClick={()=>setActive('Notifications')}><Bell size={18}/><span>Notifications</span><i className="notification-dot"/></button>
   <button className="nav-item" onClick={()=>setActive('Settings')}><Settings size={18}/><span>Settings</span></button>
   <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>Need a hand?</b><span>Visit our help centre</span><button>Get support <ArrowUpRight size={13}/></button></div><div className="profile"><div className="avatar admin">AW</div><div><b>Abdul Washid</b><span>Administrator</span></div><MoreHorizontal size={19}/></div></div>
  </aside>
  {mobile&&<div className="scrim" onClick={()=>setMobile(false)}/>}
  <main className="main-area">
   <header className="topbar"><button className="menu-toggle" onClick={()=>setMobile(true)}><Menu/></button><div className="breadcrumb">Workspace <span>/</span> <b>{active}</b></div><div className="top-actions"><div className="searchbox"><Search size={16}/><input placeholder="Search anything..." value={query} onChange={e=>setQuery(e.target.value)}/><kbd>⌘ K</kbd></div><button className="icon-btn bell"><Bell size={18}/><i/></button><div className="top-avatar">AW</div></div></header>
   <div className="content">
    <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> TUESDAY, DECEMBER 24, 2026</div><h1>{active==='Overview'?'Good morning, Abdul':active}</h1><p>{active==='Overview'?'Here’s what’s happening across your workforce today.':'Manage your '+active.toLowerCase()+' in one place.'}</p></div><button className="primary-btn" onClick={()=>setActive('Workers')}><Plus size={17}/> Add worker</button></div>
    <section className="stats-grid">{stats.map((s,i)=><article className="stat-card" key={s.label}><div className="stat-top"><span>{s.label}</span><div className={'stat-icon icon-'+i}><s.icon size={18}/></div></div><div className="stat-value">{s.value}</div><div className="stat-foot"><span className={s.up?'positive':'negative'}>{s.up?<ArrowUpRight size={14}/>:<ArrowDownRight size={14}/>} {s.change}</span><span>{s.note}</span></div></article>)}</section>
    <section className="middle-grid"><article className="panel attendance-panel"><div className="panel-heading"><div><h2>Attendance overview</h2><p>Workforce presence for today</p></div><button className="period-btn">Today <ChevronDown size={14}/></button></div><div className="attendance-content"><div className="donut-wrap"><div className="donut"><div><strong>87.5%</strong><span>Attendance</span></div></div></div><div className="attendance-legend"><div><i className="legend-present"/><span>Present</span><b>112</b></div><div><i className="legend-late"/><span>Late</span><b>08</b></div><div><i className="legend-absent"/><span>Absent</span><b>08</b></div><div><i className="legend-leave"/><span>On leave</span><b>04</b></div></div></div><div className="panel-link" onClick={()=>setActive('Attendance')}>View attendance report <ArrowUpRight size={15}/></div></article>
    <article className="panel payroll-panel"><div className="panel-heading"><div><h2>Payroll summary</h2><p>December 2026 · Estimated</p></div><button className="more-btn"><MoreHorizontal size={19}/></button></div><div className="payroll-total">₹8,42,500</div><span className="payroll-label">Total payable this month</span><div className="payroll-bar"><span/></div><div className="payroll-breakdown"><div><span><i className="bar-paid"/>Paid</span><b>₹6,18,000</b></div><div><span><i className="bar-pending"/>Pending</span><b>₹2,24,500</b></div></div><button className="outline-btn" onClick={()=>setActive('Payroll')}>Manage payroll <ArrowUpRight size={15}/></button></article></section>
    <section className="panel workers-panel"><div className="panel-heading"><div><h2>Team overview</h2><p>Your workforce across active projects</p></div><button className="text-btn" onClick={()=>setActive('Workers')}>View all workers <ArrowUpRight size={15}/></button></div><div className="table-wrap"><table><thead><tr><th>WORKER</th><th>ROLE</th><th>PROJECT</th><th>STATUS</th><th/></tr></thead><tbody>{filtered.map(w=><tr key={w.name}><td><div className="worker-cell"><div className={'avatar '+w.tone}>{w.initials}</div><b>{w.name}</b></div></td><td>{w.role}</td><td>{w.project}</td><td><span className={'status '+w.status.toLowerCase()}><i/>{w.status}</span></td><td><button className="row-more"><MoreHorizontal size={18}/></button></td></tr>)}</tbody></table>{filtered.length===0&&<div className="empty">No workers match your search.</div>}</div></section>
    <footer>© 2026 CrewBook <span>Built for teams that build the world.</span><span className="version">VERSION 1.0.0</span></footer>
   </div>
  </main>
 </div>
}