import React, { useState } from 'react';
import { Card, Button, Chip } from '../components/ui';
import { FileText, Download, Share2, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Reports() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const reports = [
    { title: 'Department Performance Report', generated: '2 days ago' },
    { title: 'Student Risk Report', generated: 'Available' },
    { title: 'Faculty Contribution Report', generated: 'Available' },
    { title: 'Placement Readiness Report', generated: 'Available' }
  ];

  return (
    <div className="flex-col gap-6 relative" style={{ height: '100%' }}>
      <h1 className="h1">Reports & Evidence Center</h1>

      <div className="grid grid-cols-2 gap-6">
        {reports.map((r, i) => (
          <Card key={i} className="flex-col justify-between" style={{ height: '280px', padding: '32px' }}>
            <div className="flex-col gap-2">
              <FileText size={32} color="var(--color-primary-navy)" />
              <h2 className="h2 mt-4">{r.title}</h2>
              <p className="caption text-secondary">
                {r.title === 'Student Risk Report' ? 'Filtered exports available' : `Last generated: ${r.generated}`}
              </p>
            </div>
            
            <div className="flex items-center justify-between mt-auto pt-6" style={{ borderTop: '1px solid var(--color-border)' }}>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 caption cursor-pointer">
                  <input type="radio" name={`format-${i}`} defaultChecked /> PDF
                </label>
                <label className="flex items-center gap-2 caption cursor-pointer">
                  <input type="radio" name={`format-${i}`} /> CSV
                </label>
              </div>
              <Button onClick={() => setShowModal(true)}>Generate <ChevronRight size={16} /></Button>
            </div>
          </Card>
        ))}
      </div>

      <Card className="flex items-center justify-between" style={{ padding: '32px', backgroundColor: 'var(--color-surface)', opacity: 0.7, borderStyle: 'dashed' }}>
        <div className="flex items-center gap-4">
          <FileText size={32} color="var(--color-text-secondary)" />
          <div className="flex-col">
            <h2 className="h2 text-secondary flex items-center gap-3">
              Accreditation Evidence Center
              <Chip text="V2" status="watch" style={{ border: '1px solid var(--color-watch)', background: 'transparent' }} />
            </h2>
            <p className="caption text-secondary">Central repository for NAAC/NBA documentation.</p>
          </div>
        </div>
        <Button variant="ghost" disabled>Coming Soon</Button>
      </Card>

      {/* Generation Modal Overlay */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15, 23, 42, 0.4)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Card className="flex-col gap-6" style={{ width: '480px', padding: '32px' }}>
            <h2 className="h2">Generate Report</h2>
            <div className="flex-col gap-4">
              <div className="flex-col gap-2">
                <label className="caption font-medium">Department</label>
                <select style={{ padding: '8px', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
                  <option>All Departments</option>
                </select>
              </div>
              <div className="flex-col gap-2">
                <label className="caption font-medium">Programme</label>
                <select style={{ padding: '8px', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
                  <option>All Programmes</option>
                </select>
              </div>
              <div className="flex-col gap-2">
                <label className="caption font-medium">Date Range</label>
                <select style={{ padding: '8px', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
                  <option>Last 30 Days</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <Button variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button onClick={() => navigate('/reports/preview')}>Generate PDF</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
