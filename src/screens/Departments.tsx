import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Chip, Sparkline } from '../components/ui';
import { departmentsData } from '../data';
import { ChevronRight, ArrowDownRight, ArrowUpRight, ArrowRight } from 'lucide-react';

export default function Departments() {
  const navigate = useNavigate();

  return (
    <div className="flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="h1">Departments</h1>
      </div>
      
      <Card className="flex items-center gap-4 py-3 px-4">
        <div className="caption text-secondary" style={{ width: '60px' }}>Filters</div>
        <select style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--color-border)', fontSize: '14px' }}>
          <option>All Programmes</option>
          <option>B.Tech</option>
          <option>MBA</option>
          <option>BBA</option>
        </select>
        <select style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--color-border)', fontSize: '14px' }}>
          <option>All Semesters</option>
          <option>Sem 1</option>
          <option>Sem 2</option>
        </select>
        <div style={{ flex: 1 }} />
        <select style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--color-border)', fontSize: '14px' }}>
          <option>Trend: 7 days</option>
          <option>Trend: 30 days</option>
          <option>Trend: 90 days</option>
        </select>
      </Card>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Department</th>
              <th>Health Score</th>
              <th>Trend</th>
              <th>Active Students</th>
              <th>At-Risk</th>
              <th>Faculty Coverage</th>
              <th>Placement Readiness</th>
              <th style={{ width: '40px' }}></th>
            </tr>
          </thead>
          <tbody>
            {departmentsData.map(d => (
              <tr 
                key={d.id} 
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/departments/${d.id}`)}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-surface)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <td style={{ fontWeight: 500 }}>{d.name}</td>
                <td>
                  <Chip 
                    text={d.health.toString()} 
                    status={d.health < 60 ? 'risk' : d.health < 70 ? 'watch' : 'healthy'} 
                  />
                </td>
                <td>
                  <div className="flex items-center gap-2">
                    <Sparkline 
                      data={d.trend === 'up' ? [60,65,70] : d.trend === 'down' ? [70,65,60] : [65,65,65]} 
                      color={d.trend === 'up' ? 'var(--color-healthy)' : d.trend === 'down' ? 'var(--color-risk)' : 'var(--color-text-secondary)'} 
                    />
                    <span style={{ fontSize: '12px', color: d.trend === 'up' ? 'var(--color-healthy)' : d.trend === 'down' ? 'var(--color-risk)' : 'var(--color-text-secondary)' }}>
                      {d.trend === 'up' ? <ArrowUpRight size={14} /> : d.trend === 'down' ? <ArrowDownRight size={14} /> : <ArrowRight size={14} />}
                    </span>
                  </div>
                </td>
                <td>{d.students}</td>
                <td>
                  <span style={{ color: d.atRisk > 50 ? 'var(--color-risk)' : 'inherit', fontWeight: d.atRisk > 50 ? 500 : 400 }}>
                    {d.atRisk}
                  </span>
                </td>
                <td>
                  <div className="flex items-center gap-2">
                    <div style={{ width: '60px', height: '6px', backgroundColor: 'var(--color-surface)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ width: '80%', height: '100%', backgroundColor: 'var(--color-primary-navy)' }} />
                    </div>
                    <span className="caption">19/24 subjects</span>
                  </div>
                </td>
                <td>{d.placementReady}%</td>
                <td style={{ textAlign: 'right', color: 'var(--color-text-secondary)' }}>
                  <ChevronRight size={16} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
