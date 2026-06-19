import React from 'react';
import { Card, Chip } from '../components/ui';
import { facultyWorkloadData } from '../data';

export default function FacultyWorkload() {
  return (
    <div className="flex-col gap-6">
      <div className="flex-col gap-1">
        <h1 className="h1">Faculty Workload & Contribution</h1>
        <p className="caption">Workload balance and enablement — not performance ranking</p>
      </div>

      <Card className="flex items-center gap-4 py-3 px-4">
        <select style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--color-border)', fontSize: '14px' }}>
          <option>All Departments</option>
          <option>CSE</option>
          <option>BCA</option>
          <option>ECE</option>
        </select>
        
        <label className="flex items-center gap-2" style={{ fontSize: '14px', cursor: 'pointer' }}>
          <input type="checkbox" /> Show overloaded only
        </label>
        
        <div style={{ flex: 1 }} />
        
        <select style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--color-border)', fontSize: '14px' }}>
          <option>Sort by: Workload Score</option>
          <option>Sort by: SLA Delay</option>
        </select>
      </Card>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Faculty</th>
              <th>Department</th>
              <th>Subjects</th>
              <th>Students Mapped</th>
              <th>Classes (Done/Planned)</th>
              <th>Materials Uploaded</th>
              <th>Assignment Review SLA</th>
              <th>AI Content Usage</th>
              <th>Workload Status</th>
            </tr>
          </thead>
          <tbody>
            {facultyWorkloadData.map(f => (
              <tr key={f.name}>
                <td style={{ fontWeight: 500 }}>{f.name}</td>
                <td>{f.dept}</td>
                <td>{f.subjects}</td>
                <td>{f.students}</td>
                <td>{f.classesDone} / {f.classesPlanned}</td>
                <td>{f.materials}</td>
                <td>
                  <span style={{ color: f.sla > 48 ? 'var(--color-risk)' : 'var(--color-healthy)', fontWeight: 500 }}>
                    {f.sla} hrs
                  </span>
                </td>
                <td>{f.support ? 'Low' : 'High'}</td>
                <td>
                  <Chip 
                    text={f.support ? 'Needs support' : 'Balanced'} 
                    status={f.support ? 'risk' : 'healthy'} 
                  />
                  {f.support && <Chip text="V2" status="watch" className="ml-2" style={{ border: '1px solid var(--color-watch)', background: 'transparent' }}/>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Card className="flex items-center gap-6" style={{ padding: '24px' }}>
        <div style={{ flex: '0 0 250px' }}>
          <h3 className="h3 mb-1">5 faculty flagged for support</h3>
          <p className="caption">Institution-wide workload distribution</p>
        </div>
        <div style={{ flex: 1, display: 'flex', height: '32px', borderRadius: '16px', overflow: 'hidden' }}>
          <div style={{ width: '15%', backgroundColor: 'var(--color-info)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '12px' }}>Under-utilized (15%)</div>
          <div style={{ width: '75%', backgroundColor: 'var(--color-healthy)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '12px' }}>Balanced (75%)</div>
          <div style={{ width: '10%', backgroundColor: 'var(--color-risk)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '12px' }}>Overloaded (10%)</div>
        </div>
      </Card>
    </div>
  );
}
