import React from 'react';
import { Card, Chip } from '../components/ui';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function AcademicOps() {
  const timetableData = Array.from({ length: 12 }).map((_, i) => ({
    week: `W${27 + i}`,
    planned: 400,
    completed: 400 - Math.floor(Math.random() * 50)
  }));

  const matrixRows = ['CSE', 'BCA', 'ECE', 'MBA', 'BBA', 'B.Com'];
  const matrixCols = ['Faculty Mapped', 'Resources Uploaded', 'Quizzes Created', 'Assignments'];

  return (
    <div className="flex-col gap-6">
      <h1 className="h1">Academic Operations</h1>

      {/* KPI Tiles */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="flex-col justify-center gap-1" style={{ padding: '20px' }}>
          <div className="caption text-secondary">Timetable Completion</div>
          <div className="numeric-kpi">87%</div>
        </Card>
        <Card className="flex-col justify-center gap-1" style={{ padding: '20px' }}>
          <div className="caption text-secondary">Subjects with Resources</div>
          <div className="numeric-kpi">78%</div>
        </Card>
        <Card className="flex-col justify-center gap-1" style={{ padding: '20px' }}>
          <div className="caption text-secondary">Missed Classes (week)</div>
          <div className="numeric-kpi text-watch">24</div>
        </Card>
        <Card className="flex-col justify-center gap-1" style={{ padding: '20px' }}>
          <div className="caption text-secondary">Pending Class Notes</div>
          <div className="numeric-kpi text-risk">38</div>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Timetable Health */}
        <Card className="flex-col gap-4">
          <h3 className="h3">Timetable Health (Last 12 Weeks)</h3>
          <div style={{ height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timetableData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="planned" stroke="var(--color-text-secondary)" strokeDasharray="5 5" name="Planned" />
                <Line type="monotone" dataKey="completed" stroke="var(--color-primary-navy)" strokeWidth={2} name="Completed" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Coverage Matrix */}
        <Card className="flex-col gap-4">
          <h3 className="h3">Subject Coverage Matrix</h3>
          <div className="flex-col" style={{ border: '1px solid var(--color-border)', borderRadius: '6px', overflow: 'hidden' }}>
            <div className="flex bg-surface" style={{ borderBottom: '1px solid var(--color-border)' }}>
              <div style={{ flex: 1, padding: '12px' }}></div>
              {matrixCols.map(c => <div key={c} className="caption text-secondary" style={{ flex: 1, padding: '12px', textAlign: 'center' }}>{c}</div>)}
            </div>
            {matrixRows.map(r => (
              <div key={r} className="flex items-center" style={{ borderBottom: '1px solid var(--color-border)' }}>
                <div style={{ flex: 1, padding: '12px', fontWeight: 500 }}>{r}</div>
                {matrixCols.map((_, i) => {
                  const val = Math.random();
                  const color = val > 0.8 ? 'var(--color-healthy)' : val > 0.4 ? 'var(--color-watch)' : 'var(--color-risk)';
                  return (
                    <div key={i} style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '12px' }}>
                      <div style={{ width: '24px', height: '24px', backgroundColor: color, borderRadius: '4px', opacity: 0.8 }} />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="flex-col gap-4">
        <h3 className="h3">Missed/Pending Classes Action Required</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Faculty</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {[1,2,3,4,5,6,7,8].map(i => (
                <tr key={i}>
                  <td>Database Management</td>
                  <td>Prof. Sneha Kulkarni</td>
                  <td>Sep {20 - i}</td>
                  <td><Chip text={i % 3 === 0 ? "Missed" : "Notes Pending"} status={i % 3 === 0 ? "risk" : "watch"} /></td>
                  <td><button className="btn btn-secondary" style={{ height: '28px', fontSize: '12px' }}>Remind</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
