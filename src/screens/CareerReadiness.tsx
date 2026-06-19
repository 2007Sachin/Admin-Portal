import React from 'react';
import { Card, Button } from '../components/ui';
import { departmentsData } from '../data';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function CareerReadiness() {
  const funnelData = [
    { stage: 'Career goal selected', value: 78 },
    { stage: 'Roadmap started', value: 64 },
    { stage: 'Resume ready', value: 51 },
    { stage: 'Aptitude cleared', value: 44 },
    { stage: 'Communication cleared', value: 39 },
    { stage: 'Mock interview done', value: 28 },
    { stage: 'Project proof', value: 22 }
  ];

  const skills = ['SQL', 'DSA', 'Communication', 'Aptitude', 'System Design', 'Resume'];
  const depts = departmentsData.map(d => d.name);

  return (
    <div className="flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="h1">Career & Placement Readiness</h1>
      </div>

      <Card className="flex items-center gap-8 py-6 px-8 bg-navy text-white" style={{ border: 'none' }}>
        <div className="flex-col gap-2">
          <div className="caption" style={{ color: 'rgba(255,255,255,0.7)' }}>Institution Readiness Index</div>
          <div className="flex items-baseline gap-4">
            <span style={{ fontSize: '48px', fontWeight: 700, lineHeight: 1 }}>47%</span>
            <span style={{ color: 'var(--color-healthy)', fontWeight: 500 }}>+4% vs last month</span>
          </div>
        </div>
        <div style={{ flex: 1 }} />
        <div className="flex gap-4">
          <div className="flex-col gap-1 items-end">
            <span className="caption" style={{ color: 'rgba(255,255,255,0.7)' }}>Total Eligible</span>
            <span className="h2">1,840</span>
          </div>
          <div className="flex-col gap-1 items-end pl-6" style={{ borderLeft: '1px solid rgba(255,255,255,0.2)' }}>
            <span className="caption" style={{ color: 'rgba(255,255,255,0.7)' }}>Placement Ready</span>
            <span className="h2" style={{ color: 'var(--color-healthy)' }}>864</span>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-6">
        {/* Readiness Funnel */}
        <Card className="flex-col gap-4">
          <h3 className="h3">Readiness Funnel</h3>
          <div className="flex-col gap-3">
            {funnelData.map((f, i) => (
              <div key={f.stage} className="flex items-center gap-3">
                <div style={{ width: '140px', fontSize: '13px', fontWeight: 500 }}>{f.stage}</div>
                <div style={{ flex: 1, height: '24px', backgroundColor: 'var(--color-surface)', borderRadius: '4px', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: `${f.value}%`, backgroundColor: 'var(--color-info)', borderRadius: '4px', opacity: 1 - (i * 0.1) }} />
                </div>
                <div style={{ width: '40px', textAlign: 'right', fontWeight: 600 }}>{f.value}%</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Dept Comparison */}
        <Card className="flex-col gap-4">
          <h3 className="h3">Department Readiness Comparison</h3>
          <div style={{ height: '260px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={departmentsData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="placementReady" fill="var(--color-primary-navy)" radius={[0,4,4,0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="flex gap-6">
        <Card className="flex-col gap-4" style={{ flex: 1 }}>
          <h3 className="h3">Skill Gap Heatmap</h3>
          <div className="flex-col" style={{ border: '1px solid var(--color-border)', borderRadius: '6px', overflow: 'hidden' }}>
            <div className="flex bg-surface" style={{ borderBottom: '1px solid var(--color-border)' }}>
              <div style={{ width: '140px', padding: '12px' }}></div>
              {depts.map(c => <div key={c} className="caption text-secondary" style={{ flex: 1, padding: '12px', textAlign: 'center' }}>{c}</div>)}
            </div>
            {skills.map(s => (
              <div key={s} className="flex items-center" style={{ borderBottom: '1px solid var(--color-border)' }}>
                <div style={{ width: '140px', padding: '12px', fontSize: '13px', fontWeight: 500 }}>{s}</div>
                {depts.map((_, i) => {
                  const val = Math.random();
                  const color = val > 0.7 ? 'var(--color-healthy)' : val > 0.3 ? 'var(--color-watch)' : 'var(--color-risk)';
                  return (
                    <div key={i} style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '12px' }}>
                      <div style={{ width: '100%', height: '24px', backgroundColor: color, borderRadius: '2px', opacity: 0.9 }} />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </Card>

        <Card className="flex-col gap-4" style={{ width: '320px', flexShrink: 0 }}>
          <h3 className="h3">Recommended Actions</h3>
          <div className="flex-col gap-3">
            <div className="p-3 bg-surface rounded" style={{ borderRadius: '6px' }}>
              <div style={{ fontWeight: 500, fontSize: '13px' }}>Host Aptitude Workshop for BCA</div>
              <div className="caption text-secondary mt-1">Aptitude clearance is dropping</div>
              <Button variant="secondary" className="mt-2 w-full" style={{ height: '28px', fontSize: '12px' }}>Schedule</Button>
            </div>
            <div className="p-3 bg-surface rounded" style={{ borderRadius: '6px' }}>
              <div style={{ fontWeight: 500, fontSize: '13px' }}>Push resume building task</div>
              <div className="caption text-secondary mt-1">49% students haven't started</div>
              <Button variant="secondary" className="mt-2 w-full" style={{ height: '28px', fontSize: '12px' }}>Create Task</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
