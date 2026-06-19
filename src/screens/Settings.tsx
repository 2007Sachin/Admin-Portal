import React, { useState } from 'react';
import { Card, Button } from '../components/ui';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('thresholds');
  const tabs = ['Role Visibility', 'Report Preferences', 'Thresholds', 'Metric Definitions', 'Integrations'];

  return (
    <div className="flex-col gap-6 h-full">
      <h1 className="h1">Settings</h1>

      <div className="flex gap-6 h-full">
        {/* Left Sub-Nav */}
        <div className="flex-col gap-2" style={{ width: '240px', flexShrink: 0 }}>
          {tabs.map(tab => (
            <div 
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase().replace(' ', '-'))}
              style={{
                padding: '12px 16px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: activeTab === tab.toLowerCase().replace(' ', '-') ? 500 : 400,
                backgroundColor: activeTab === tab.toLowerCase().replace(' ', '-') ? 'var(--color-surface)' : 'transparent',
                color: activeTab === tab.toLowerCase().replace(' ', '-') ? 'var(--color-primary-navy)' : 'var(--color-text-secondary)',
              }}
            >
              {tab}
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="flex-col gap-6" style={{ flex: 1, paddingBottom: '48px' }}>
          {activeTab === 'thresholds' ? (
            <>
              <Card className="flex-col gap-6">
                <h2 className="h2" style={{ fontSize: '18px' }}>System Thresholds</h2>
                
                <div className="flex-col gap-8">
                  <div className="flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <label style={{ fontWeight: 500 }}>Risk Score Threshold</label>
                      <span className="numeric-kpi" style={{ fontSize: '20px' }}>65</span>
                    </div>
                    <input type="range" min="0" max="100" defaultValue="65" style={{ width: '100%' }} />
                    <p className="caption text-secondary">Students above this score are automatically flagged as "At-Risk" and surface in the Risk Radar.</p>
                  </div>

                  <div className="flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <label style={{ fontWeight: 500 }}>Faculty Overload Threshold (Students/Faculty)</label>
                      <span className="numeric-kpi" style={{ fontSize: '20px' }}>220</span>
                    </div>
                    <input type="range" min="100" max="400" defaultValue="220" style={{ width: '100%' }} />
                    <p className="caption text-secondary">Faculty managing more than this number of students will be marked as "Overloaded" for support conversations.</p>
                  </div>

                  <div className="flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <label style={{ fontWeight: 500 }}>Assignment Review SLA (Hours)</label>
                      <span className="numeric-kpi" style={{ fontSize: '20px' }}>48</span>
                    </div>
                    <input type="range" min="12" max="96" defaultValue="48" style={{ width: '100%' }} />
                    <p className="caption text-secondary">Expected turnaround time for assignment grading. Exceptions are generated if this SLA is breached.</p>
                  </div>

                  <div className="flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <label style={{ fontWeight: 500 }}>Placement Readiness Minimum Data Points</label>
                      <span className="numeric-kpi" style={{ fontSize: '20px' }}>3</span>
                    </div>
                    <input type="range" min="1" max="5" defaultValue="3" style={{ width: '100%' }} />
                    <p className="caption text-secondary">Number of mandatory funnel stages a student must complete to be included in Readiness calculations.</p>
                  </div>
                </div>

                <div className="flex justify-end pt-4 mt-2" style={{ borderTop: '1px solid var(--color-border)' }}>
                  <Button>Save Thresholds</Button>
                </div>
              </Card>

              <div className="flex-col gap-4 mt-4">
                <h2 className="h2" style={{ fontSize: '18px' }}>Metric Definitions (Glossary Preview)</h2>
                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4 flex-col gap-2">
                    <div style={{ fontWeight: 500 }}>Institution Health Score</div>
                    <p className="caption text-secondary font-mono" style={{ padding: '8px', backgroundColor: 'var(--color-surface)', borderRadius: '4px' }}>
                      (Academic * 0.3) + (Stu. Engagement * 0.2) + (Fac. Engagement * 0.2) + (Readiness * 0.2) + (Ops * 0.1)
                    </p>
                  </Card>
                  <Card className="p-4 flex-col gap-2">
                    <div style={{ fontWeight: 500 }}>Student Risk Score</div>
                    <p className="caption text-secondary font-mono" style={{ padding: '8px', backgroundColor: 'var(--color-surface)', borderRadius: '4px' }}>
                      MAX(Academic Risk, Engagement Risk) * 0.6 + AVG(Other Risks) * 0.4
                    </p>
                  </Card>
                  <Card className="p-4 flex-col gap-2">
                    <div style={{ fontWeight: 500 }}>Placement Readiness %</div>
                    <p className="caption text-secondary font-mono" style={{ padding: '8px', backgroundColor: 'var(--color-surface)', borderRadius: '4px' }}>
                      (Students completing &gt;= Minimum Data Points / Total Eligible Students) * 100
                    </p>
                  </Card>
                  <Card className="p-4 flex-col gap-2">
                    <div style={{ fontWeight: 500 }}>Faculty Workload Score</div>
                    <p className="caption text-secondary font-mono" style={{ padding: '8px', backgroundColor: 'var(--color-surface)', borderRadius: '4px' }}>
                      (Mapped Students / Target Ratio) + (SLA Delay / Max SLA)
                    </p>
                  </Card>
                </div>
              </div>
            </>
          ) : (
            <Card className="flex items-center justify-center p-12 text-secondary">
              Settings page for {activeTab.replace('-', ' ')} coming soon
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
