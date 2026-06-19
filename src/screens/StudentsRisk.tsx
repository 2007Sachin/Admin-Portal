import React, { useState } from 'react';
import { Card, Chip, Button } from '../components/ui';
import { studentsRiskData } from '../data';
import { Download, Users, X, ChevronRight } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

export default function StudentsRisk() {
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  const riskTabs = [
    { name: 'Academic', count: 87 },
    { name: 'Engagement', count: 64 },
    { name: 'Career', count: 41 },
    { name: 'Placement', count: 92 },
    { name: 'Communication', count: 38 },
    { name: 'Support', count: 19 },
  ];

  return (
    <div className="flex-col gap-6" style={{ position: 'relative', height: '100%' }}>
      <div className="flex items-center justify-between">
        <h1 className="h1">Student Success & Risk Radar</h1>
        <div className="flex gap-3">
          <Button variant="secondary"><Download size={16}/> Export CSV</Button>
          <Button><Users size={16}/> Bulk assign</Button>
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto" style={{ paddingBottom: '4px' }}>
        {riskTabs.map(tab => (
          <div key={tab.name} className="flex items-center gap-2" style={{ padding: '8px 16px', borderRadius: '20px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', cursor: 'pointer' }}>
            <span style={{ fontWeight: 500 }}>{tab.name}</span>
            <Chip text={tab.count.toString()} status="neutral" />
          </div>
        ))}
      </div>

      <div className="flex gap-6" style={{ flex: 1, minHeight: 0 }}>
        {/* Left Rail */}
        <Card className="flex-col gap-6" style={{ width: '240px', flexShrink: 0, overflowY: 'auto' }}>
          <div className="flex-col gap-2">
            <label className="caption" style={{ fontWeight: 600 }}>Department</label>
            {['BCA', 'ECE', 'MBA', 'BBA', 'B.Com', 'CSE'].map(d => (
              <label key={d} className="flex items-center gap-2" style={{ fontSize: '14px' }}>
                <input type="checkbox" defaultChecked /> {d}
              </label>
            ))}
          </div>
          <div className="flex-col gap-2">
            <label className="caption" style={{ fontWeight: 600 }}>Programme</label>
            <select style={{ padding: '6px', borderRadius: '4px', border: '1px solid var(--color-border)' }}>
              <option>All</option>
            </select>
          </div>
          <div className="flex-col gap-2">
            <label className="caption" style={{ fontWeight: 600 }}>Semester</label>
            <select style={{ padding: '6px', borderRadius: '4px', border: '1px solid var(--color-border)' }}>
              <option>All</option>
            </select>
          </div>
          <div className="flex-col gap-2">
            <label className="caption" style={{ fontWeight: 600 }}>Risk Level (&gt;60)</label>
            <input type="range" min="0" max="100" defaultValue="60" />
          </div>
        </Card>

        {/* Main Table */}
        <div className="table-container" style={{ flex: 1 }}>
          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Department</th>
                <th>Sem</th>
                <th>Overall Risk</th>
                <th>Primary Reason</th>
                <th>Last Active</th>
                <th>Assigned Faculty</th>
                <th>Intervention Status</th>
              </tr>
            </thead>
            <tbody>
              {studentsRiskData.map(s => (
                <tr key={s.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedStudent(s)}>
                  <td style={{ fontWeight: 500, color: 'var(--color-primary-navy)' }}>{s.id}</td>
                  <td>{s.dept}</td>
                  <td>{s.sem}</td>
                  <td><Chip text={s.overallRisk.toString()} status={s.overallRisk > 80 ? 'risk' : 'watch'} /></td>
                  <td style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.primaryReason}</td>
                  <td>{s.lastActive}</td>
                  <td>{s.assignedFaculty}</td>
                  <td>{s.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Drawer Overlay */}
      {selectedStudent && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15, 23, 42, 0.4)', zIndex: 100, display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '480px', backgroundColor: 'var(--color-background)', height: '100%', boxShadow: '-4px 0 24px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column' }}>
            <div className="flex items-center justify-between p-6" style={{ padding: '24px', borderBottom: '1px solid var(--color-border)' }}>
              <div className="flex items-center gap-4">
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-primary-navy)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {selectedStudent.id.substring(0, 2)}
                </div>
                <div className="flex-col">
                  <div className="h2">{selectedStudent.id}</div>
                  <div className="caption">{selectedStudent.dept} · Sem {selectedStudent.sem}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Chip text={`Risk: ${selectedStudent.overallRisk}`} status={selectedStudent.overallRisk > 80 ? 'risk' : 'watch'} />
                <Button variant="ghost" onClick={() => setSelectedStudent(null)}><X size={20} /></Button>
              </div>
            </div>

            <div style={{ padding: '24px', flex: 1, overflowY: 'auto' }} className="flex-col gap-6">
              <div className="flex-col gap-2">
                <h3 className="h3">Risk Radar</h3>
                <div style={{ height: '240px', backgroundColor: 'var(--color-surface)', borderRadius: '8px', padding: '16px' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={[
                      { subject: 'Academic', A: 80, fullMark: 100 },
                      { subject: 'Engagement', A: 90, fullMark: 100 },
                      { subject: 'Career', A: 40, fullMark: 100 },
                      { subject: 'Placement', A: 30, fullMark: 100 },
                      { subject: 'Communication', A: 60, fullMark: 100 },
                      { subject: 'Support', A: 50, fullMark: 100 },
                    ]}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                      <Radar name="Risk" dataKey="A" stroke="var(--color-risk)" fill="var(--color-risk)" fillOpacity={0.4} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="flex-col gap-4">
                <h3 className="h3">Primary risk drivers</h3>
                <Card className="flex-col gap-3">
                  <div className="flex gap-2">
                    <span className="text-risk font-medium">1.</span>
                    <span>{selectedStudent.primaryReason}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-watch font-medium">2.</span>
                    <span>Low participation in practice labs</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-watch font-medium">3.</span>
                    <span>Has not updated resume</span>
                  </div>
                </Card>
              </div>

              <div className="flex-col gap-4">
                <h3 className="h3">Intervention history</h3>
                <div className="p-4" style={{ backgroundColor: 'var(--color-surface)', borderRadius: '8px', textAlign: 'center', color: 'var(--color-text-secondary)', padding: '32px 0' }}>
                  No prior interventions logged
                </div>
              </div>
            </div>

            <div style={{ padding: '16px 24px', borderTop: '1px solid var(--color-border)', display: 'flex', gap: '12px' }}>
              <select style={{ flex: 1, padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--color-border)', fontSize: '14px' }}>
                <option>Assign to faculty</option>
                <option>Assign to HOD</option>
              </select>
              <Button variant="secondary">Add note</Button>
              <Button>Mark resolved</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
