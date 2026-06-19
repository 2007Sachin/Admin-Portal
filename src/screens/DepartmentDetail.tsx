import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Chip, Button } from '../components/ui';
import { departmentsData } from '../data';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function DepartmentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  
  const dept = departmentsData.find(d => d.id === (id || 'bca')) || departmentsData[0];

  const TABS = ['Overview', 'Students', 'Faculty', 'Academics', 'Placement', 'Risks'];

  const trendData = [
    { day: 'Day 1', score: 71 },
    { day: 'Day 30', score: 68 },
    { day: 'Day 60', score: 65 },
    { day: 'Day 90', score: dept.health }
  ];

  return (
    <div className="flex-col gap-6">
      {/* Header Strip */}
      <div className="flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="h1">{dept.name} · {dept.fullName}</h1>
            <Chip text={`${dept.health} · ${dept.health < 60 ? 'Risk' : dept.health < 70 ? 'Watch' : 'Healthy'}`} status={dept.health < 60 ? 'risk' : dept.health < 70 ? 'watch' : 'healthy'} />
            {dept.trend === 'down' && <Chip text="Falling 7d ▼" status="risk" />}
          </div>
          <div className="flex items-center gap-3">
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--color-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, border: '1px solid var(--color-border)' }}>
              {dept.hod.split(' ').map(n => n[0]).join('').replace('.', '')}
            </div>
            <div className="flex-col">
              <span style={{ fontSize: '14px', fontWeight: 500 }}>{dept.hod}</span>
              <span className="caption">Head of Department</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-6" style={{ borderBottom: '1px solid var(--color-border)' }}>
          {TABS.map(tab => (
            <div 
              key={tab} 
              onClick={() => setActiveTab(tab.toLowerCase())}
              style={{ 
                paddingBottom: '12px', 
                cursor: 'pointer',
                fontWeight: activeTab === tab.toLowerCase() ? 500 : 400,
                color: activeTab === tab.toLowerCase() ? 'var(--color-primary-navy)' : 'var(--color-text-secondary)',
                borderBottom: activeTab === tab.toLowerCase() ? '2px solid var(--color-primary-navy)' : '2px solid transparent',
                marginBottom: '-1px'
              }}
            >
              {tab}
            </div>
          ))}
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="flex-col gap-6">
          {/* 4 KPI Cards */}
          <div className="grid grid-cols-4 gap-4">
            <Card className="flex-col justify-center" style={{ padding: '20px' }}>
              <div className="caption text-secondary">Active Students</div>
              <div className="numeric-kpi">{dept.students}</div>
            </Card>
            <Card className="flex-col justify-center" style={{ padding: '20px' }}>
              <div className="caption text-secondary">Faculty</div>
              <div className="numeric-kpi">{dept.faculty}</div>
            </Card>
            <Card className="flex-col justify-center" style={{ padding: '20px' }}>
              <div className="caption text-secondary">At-Risk Students</div>
              <div className="numeric-kpi text-risk">{dept.atRisk}</div>
              <div className="caption text-secondary">{Math.round((dept.atRisk / dept.students)*100)}% of cohort</div>
            </Card>
            <Card className="flex-col justify-center" style={{ padding: '20px' }}>
              <div className="caption text-secondary">Placement Ready</div>
              <div className="numeric-kpi text-info">{dept.placementReady}%</div>
            </Card>
          </div>

          {/* 2-Column Section */}
          <div className="flex gap-4">
            <Card className="flex-col gap-4" style={{ flex: '0 0 50%' }}>
              <h3 className="h3">Why this department is flagged</h3>
              <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li><strong>Practice Lab Adoption:</strong> Fell by 14% over the last 2 weeks in Semester 4.</li>
                <li><strong>Faculty Workload:</strong> 3 faculty members are overloaded (&gt;80 hrs SLA for reviews).</li>
                <li><strong>Quiz Scores:</strong> Average drop of 8% in core subjects compared to last semester.</li>
              </ul>
            </Card>
            <Card className="flex-col gap-4" style={{ flex: '0 0 calc(50% - 16px)' }}>
              <h3 className="h3">Health Score Trend (90 Days)</h3>
              <div style={{ height: '200px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} />
                    <YAxis domain={[50, 80]} axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Line type="monotone" dataKey="score" stroke={dept.trend === 'down' ? 'var(--color-risk)' : 'var(--color-healthy)'} strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          {/* Recommended Actions */}
          <Card className="flex-col gap-4">
            <h3 className="h3">Recommended Actions</h3>
            <div className="flex-col gap-3">
              {[
                { id: 1, title: 'Review practice lab usage with Sem 4 faculty', type: 'Academic' },
                { id: 2, title: 'Reallocate assignment load for Prof. Sneha Kulkarni', type: 'Faculty' },
                { id: 3, title: 'Schedule intervention for 112 at-risk students', type: 'Student Success' }
              ].map(action => (
                <div key={action.id} className="flex items-center justify-between" style={{ padding: '16px', border: '1px solid var(--color-border)', borderRadius: '6px' }}>
                  <div className="flex-col">
                    <div style={{ fontWeight: 500 }}>{action.title}</div>
                    <div className="caption text-secondary">{action.type}</div>
                  </div>
                  <Button variant="secondary" onClick={() => navigate('/actions')}>Assign to HOD</Button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
      
      {activeTab !== 'overview' && (
        <Card className="flex items-center justify-center py-12">
          <div className="text-secondary">Tab content for {activeTab} goes here.</div>
        </Card>
      )}
    </div>
  );
}
