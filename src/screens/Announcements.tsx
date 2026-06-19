import React from 'react';
import { Card, Button } from '../components/ui';
import { Send, Clock, CheckCircle2 } from 'lucide-react';

export default function Announcements() {
  return (
    <div className="flex-col gap-6">
      <h1 className="h1">Announcements</h1>

      <div className="flex gap-6">
        {/* Compose Form */}
        <Card className="flex-col gap-6" style={{ flex: '0 0 60%' }}>
          <h2 className="h2" style={{ fontSize: '18px' }}>Compose Announcement</h2>
          
          <div className="flex-col gap-4">
            <div className="flex-col gap-2">
              <label className="caption font-medium">Title</label>
              <input type="text" placeholder="e.g. Mid-sem assessment update" style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--color-border)', width: '100%' }} />
            </div>

            <div className="flex-col gap-2">
              <label className="caption font-medium">Message Body</label>
              <div style={{ border: '1px solid var(--color-border)', borderRadius: '6px', overflow: 'hidden' }}>
                <div className="flex items-center gap-2 bg-surface p-2" style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <button style={{ border: 'none', background: 'transparent', fontWeight: 'bold', cursor: 'pointer', padding: '0 4px' }}>B</button>
                  <button style={{ border: 'none', background: 'transparent', fontStyle: 'italic', cursor: 'pointer', padding: '0 4px' }}>I</button>
                  <button style={{ border: 'none', background: 'transparent', textDecoration: 'underline', cursor: 'pointer', padding: '0 4px' }}>U</button>
                </div>
                <textarea rows={6} style={{ width: '100%', border: 'none', padding: '12px', resize: 'vertical', outline: 'none' }} placeholder="Type your announcement here..."></textarea>
              </div>
            </div>

            <div className="flex-col gap-2">
              <label className="caption font-medium">Target Audience</label>
              <div style={{ border: '1px solid var(--color-border)', borderRadius: '6px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label className="flex items-center gap-2"><input type="checkbox" /> Institution (All)</label>
                <div className="pl-6 flex-col gap-2">
                  <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Department: BCA</label>
                  <label className="flex items-center gap-2"><input type="checkbox" /> Department: ECE</label>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4 pt-6" style={{ borderTop: '1px solid var(--color-border)' }}>
              <label className="flex items-center gap-2">
                <input type="checkbox" /> Schedule for later <Clock size={16} className="text-secondary ml-1" />
              </label>
              <Button className="flex items-center gap-2"><Send size={16} /> Send Announcement</Button>
            </div>
          </div>
        </Card>

        {/* Sent Announcements */}
        <div className="flex-col gap-4" style={{ flex: 1 }}>
          <h2 className="h2" style={{ fontSize: '18px' }}>Sent Announcements</h2>
          
          <div className="flex-col gap-3">
            {[
              { title: 'Mid-sem assessment update', sent: 'Today, 10:00 AM', read: 2341, total: 2891, pct: 81 },
              { title: 'New practice lab module available', sent: 'Yesterday, 2:30 PM', read: 412, total: 487, pct: 85 },
              { title: 'Reminder: Resume building workshop', sent: 'Mon, Sep 15', read: 840, total: 1840, pct: 46 }
            ].map((a, i) => (
              <Card key={i} className="flex-col gap-3 p-4">
                <div className="flex items-start justify-between">
                  <div style={{ fontWeight: 500 }}>{a.title}</div>
                  <div className="caption text-secondary">{a.sent}</div>
                </div>
                <div className="flex-col gap-1">
                  <div className="flex items-center justify-between caption">
                    <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-healthy" /> {a.read} / {a.total} read</span>
                    <span>{a.pct}%</span>
                  </div>
                  <div style={{ width: '100%', height: '4px', backgroundColor: 'var(--color-surface)', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ width: `${a.pct}%`, height: '100%', backgroundColor: 'var(--color-healthy)' }} />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
