import React from 'react';
import { Card, Button } from '../components/ui';
import { Download, Share2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ReportPreview() {
  const navigate = useNavigate();

  return (
    <div className="flex-col" style={{ height: 'calc(100vh - var(--topbar-height) - 48px)' }}>
      <div className="flex items-center gap-4 mb-4">
        <Button variant="ghost" onClick={() => navigate('/reports')} style={{ padding: '0 8px' }}>
          <ArrowLeft size={20} />
        </Button>
        <h1 className="h2">Placement Readiness Report</h1>
      </div>

      <div className="flex gap-6 h-full">
        {/* Left Thumbnail Rail */}
        <div className="flex-col gap-4" style={{ width: '120px', overflowY: 'auto', paddingRight: '8px' }}>
          {[1,2,3,4].map(page => (
            <div 
              key={page} 
              style={{ 
                height: '160px', 
                backgroundColor: 'white', 
                border: page === 1 ? '2px solid var(--color-primary-navy)' : '1px solid var(--color-border)',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <span className="caption text-secondary">Page {page}</span>
            </div>
          ))}
        </div>

        {/* Main Viewer */}
        <div style={{ flex: 1, backgroundColor: 'var(--color-border)', borderRadius: '8px', padding: '24px', overflowY: 'auto', display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: '800px', backgroundColor: 'white', minHeight: '1130px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', padding: '64px' }}>
            <div className="flex justify-between items-start mb-12">
              <div className="flex items-center gap-3">
                <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--color-primary-navy)', borderRadius: '4px' }} />
                <div style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-primary-navy)' }}>Sunrise Institute</div>
              </div>
              <div className="text-right">
                <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--color-primary-navy)', fontFamily: 'serif' }}>Placement Readiness Report</div>
                <div className="caption text-secondary mt-2">Week 38, FY26</div>
              </div>
            </div>

            <div className="flex-col gap-8">
              <section>
                <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-primary-navy)', borderBottom: '2px solid var(--color-primary-navy)', paddingBottom: '8px', marginBottom: '16px', fontFamily: 'serif' }}>Executive Summary</h3>
                <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#333', fontFamily: 'serif' }}>
                  This report provides a comprehensive overview of the institution's placement readiness metrics across all 6 departments. Currently, the Institution Readiness Index stands at 47%, marking a 4% improvement from the previous month. Out of 1,840 eligible students, 864 are deemed placement-ready.
                </p>
              </section>

              <section>
                <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-primary-navy)', borderBottom: '2px solid var(--color-primary-navy)', paddingBottom: '8px', marginBottom: '16px', fontFamily: 'serif' }}>Readiness Funnel</h3>
                <div style={{ height: '240px', backgroundColor: 'var(--color-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  [Funnel Chart Visualization]
                </div>
              </section>
              
              <section>
                <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-primary-navy)', borderBottom: '2px solid var(--color-primary-navy)', paddingBottom: '8px', marginBottom: '16px', fontFamily: 'serif' }}>Department Comparison</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', fontFamily: 'serif' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #ccc' }}>
                      <th style={{ textAlign: 'left', padding: '12px 8px' }}>Department</th>
                      <th style={{ textAlign: 'right', padding: '12px 8px' }}>Eligible Students</th>
                      <th style={{ textAlign: 'right', padding: '12px 8px' }}>Placement Ready</th>
                      <th style={{ textAlign: 'right', padding: '12px 8px' }}>% Ready</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid #eee' }}><td style={{ padding: '12px 8px' }}>CSE</td><td style={{ textAlign: 'right', padding: '12px 8px' }}>520</td><td style={{ textAlign: 'right', padding: '12px 8px' }}>322</td><td style={{ textAlign: 'right', padding: '12px 8px' }}>62%</td></tr>
                    <tr style={{ borderBottom: '1px solid #eee' }}><td style={{ padding: '12px 8px' }}>ECE</td><td style={{ textAlign: 'right', padding: '12px 8px' }}>310</td><td style={{ textAlign: 'right', padding: '12px 8px' }}>158</td><td style={{ textAlign: 'right', padding: '12px 8px' }}>51%</td></tr>
                    <tr style={{ borderBottom: '1px solid #eee' }}><td style={{ padding: '12px 8px' }}>BCA</td><td style={{ textAlign: 'right', padding: '12px 8px' }}>410</td><td style={{ textAlign: 'right', padding: '12px 8px' }}>172</td><td style={{ textAlign: 'right', padding: '12px 8px' }}>42%</td></tr>
                  </tbody>
                </table>
              </section>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <Card className="flex-col gap-4" style={{ width: '240px', flexShrink: 0 }}>
          <h3 className="h3">Actions</h3>
          <Button className="w-full flex justify-center gap-2"><Download size={16} /> Download PDF</Button>
          <Button variant="secondary" className="w-full flex justify-center gap-2"><Download size={16} /> Download CSV</Button>
          <Button variant="secondary" className="w-full flex justify-center gap-2"><Share2 size={16} /> Share Report</Button>
        </Card>
      </div>
    </div>
  );
}
