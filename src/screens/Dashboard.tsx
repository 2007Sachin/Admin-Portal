import React from 'react';
import { Card, Chip, Sparkline, Button } from '../components/ui';
import { institutionData, departmentsData, exceptionsData } from '../data';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router-dom';
import { Info, ArrowUpRight, ArrowDownRight, ChevronRight, Download } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="flex-col gap-4" style={{ paddingBottom: '24px' }}>
      {/* Row 1: Title bar (Note: Breadcrumb is in Topbar, so we just show the date and export) */}
      <div className="flex justify-between items-center mb-2">
        <div className="caption text-secondary">Week 38 · FY26</div>
        <div className="flex gap-2">
          <select style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--color-border)', fontSize: '14px' }}>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
          </select>
          <Button variant="secondary"><Download size={16}/> Export</Button>
        </div>
      </div>

      {/* Row 2: Health Score Band */}
      <Card className="flex items-center justify-between" style={{ height: '140px', padding: '24px 32px' }}>
        <div className="flex-col gap-2" style={{ flex: '0 0 30%', borderRight: '1px solid var(--color-border)' }}>
          <div className="caption">Institution Health Score</div>
          <div className="flex items-end gap-4">
            <span style={{ fontSize: '48px', fontWeight: 700, lineHeight: 1 }}>{institutionData.healthScore}</span>
            <span className="caption">/ 100</span>
          </div>
          <div className="text-healthy caption" style={{ fontWeight: 500 }}>+3 vs last week</div>
        </div>
        
        <div className="flex" style={{ flex: 1, justifyContent: 'space-around', paddingLeft: '32px' }}>
          <SubScore label="Academic Health" score={institutionData.subScores.academic} sparkData={[60, 65, 70, 72, 76]} color="var(--color-healthy)" />
          <SubScore label="Student Engagement" score={institutionData.subScores.studentEngagement} sparkData={[75, 72, 69, 68, 68]} color="var(--color-watch)" />
          <SubScore label="Faculty Engagement" score={institutionData.subScores.facultyEngagement} sparkData={[70, 71, 73, 73, 74]} color="var(--color-healthy)" />
          <SubScore label="Placement Readiness" score={institutionData.subScores.placementReadiness} sparkData={[50, 55, 60, 62, 64]} color="var(--color-info)" />
          <SubScore label="Operational Health" score={institutionData.subScores.operationalHealth} sparkData={[80, 81, 79, 78, 79]} color="var(--color-healthy)" />
        </div>
      </Card>

      {/* Row 3: 8 KPI cards */}
      <div className="grid grid-cols-4 gap-4">
        <KPICard label="Active Students" val="2,891" trend="+4%" trendUp color="var(--color-healthy)" sparkData={[2800,2820,2850,2880,2891]} onClick={() => navigate('/students')} />
        <KPICard label="Active Faculty" val="128" trend="-2" trendUp={false} color="var(--color-text-secondary)" sparkData={[130, 130, 129, 128, 128]} onClick={() => navigate('/faculty')} />
        <KPICard label="At-Risk Students" val="247" trend="▲ 18" trendUp={false} color="var(--color-risk)" sparkData={[210, 220, 225, 230, 247]} onClick={() => navigate('/students')} />
        <KPICard label="Career-Ready" val="1,104" subtitle="38% of cohort" color="var(--color-info)" sparkData={[1000, 1020, 1050, 1080, 1104]} onClick={() => navigate('/career')} />
        
        <KPICard label="Assignment Completion" val="81%" trend="+2%" trendUp color="var(--color-healthy)" sparkData={[75, 78, 79, 80, 81]} onClick={() => navigate('/academics')} />
        <KPICard label="Avg Quiz Score" val="67/100" trend="-1" trendUp={false} color="var(--color-text-secondary)" sparkData={[68, 68, 69, 68, 67]} onClick={() => navigate('/academics')} />
        <KPICard label="Timetable Completion" val="87%" trend="-3%" trendUp={false} color="var(--color-watch)" sparkData={[92, 91, 90, 88, 87]} onClick={() => navigate('/academics')} />
        <KPICard label="Support Escalations" val="14" trend="▲ 4" trendUp={false} color="var(--color-watch)" sparkData={[8, 9, 10, 10, 14]} onClick={() => navigate('/actions')} />
      </div>

      {/* Row 4: Split 60/40 */}
      <div className="flex gap-4" style={{ height: '360px' }}>
        <Card className="flex-col gap-4" style={{ flex: '0 0 60%', overflowY: 'auto' }}>
          <h3 className="h3">Departments needing attention</h3>
          <div className="flex-col gap-4">
            {departmentsData.map(d => (
              <div key={d.id} className="flex items-center gap-4" style={{ padding: '8px 0', borderBottom: '1px solid var(--color-surface)' }}>
                <div style={{ width: '60px', fontWeight: 500 }}>{d.name}</div>
                <div style={{ flex: 1, height: '8px', backgroundColor: 'var(--color-surface)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${d.risk}%`, height: '100%', backgroundColor: d.risk > 70 ? 'var(--color-risk)' : d.risk > 50 ? 'var(--color-watch)' : 'var(--color-healthy)' }} />
                </div>
                <div className="caption" style={{ width: '120px' }}>{d.atRisk} students at risk</div>
                <Button variant="ghost" onClick={() => navigate(`/departments/${d.id}`)}>Drill down <ChevronRight size={16}/></Button>
              </div>
            ))}
          </div>
        </Card>
        
        <Card className="flex-col gap-4" style={{ flex: '0 0 calc(40% - 16px)', overflowY: 'auto' }}>
          <h3 className="h3">This Week's Exceptions</h3>
          <div className="flex-col gap-2">
            {exceptionsData.map(e => (
              <div key={e.id} className="flex items-center gap-3" style={{ height: '56px', padding: '0 12px', border: '1px solid var(--color-border)', borderRadius: '6px', cursor: 'pointer' }} onClick={() => navigate('/actions')}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: `var(--color-${e.type})` }} />
                <span className="body-text" style={{ fontSize: '13px' }}>{e.text}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Row 5: Chart */}
      <Card className="flex-col gap-4">
        <h3 className="h3">Department Comparison</h3>
        <div style={{ height: '280px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={departmentsData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: 'var(--color-surface)' }} />
              <Legend />
              <Bar dataKey="health" name="Engagement %" fill="var(--color-primary-navy)" radius={[2,2,0,0]} />
              <Bar dataKey="placementReady" name="Readiness %" fill="var(--color-info)" radius={[2,2,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

function SubScore({ label, score, sparkData, color }: { label: string, score: number, sparkData: number[], color: string }) {
  return (
    <div className="flex-col gap-1 items-center">
      <div className="caption">{label}</div>
      <div className="h2">{score}</div>
      <Sparkline data={sparkData} color={color} />
    </div>
  );
}

function KPICard({ label, val, trend, subtitle, trendUp, color, sparkData, onClick }: any) {
  return (
    <Card className="flex-col justify-between" style={{ height: '140px', cursor: 'pointer', padding: '20px' }} onClick={onClick}>
      <div className="flex justify-between items-start">
        <div className="caption text-secondary flex items-center gap-1">
          {label} <Info size={12} />
        </div>
        {trend && (
          <div style={{ color, fontSize: '12px', fontWeight: 500, display: 'flex', alignItems: 'center' }}>
            {trend} {trendUp !== undefined && (trendUp ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>)}
          </div>
        )}
      </div>
      <div className="flex items-end justify-between">
        <div className="flex-col">
          <div className="numeric-kpi">{val}</div>
          {subtitle && <div className="caption text-secondary mt-1">{subtitle}</div>}
        </div>
        <Sparkline data={sparkData} color={color} />
      </div>
    </Card>
  );
}
