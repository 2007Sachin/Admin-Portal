import React, { useState } from 'react';
import { Card, Chip, Button } from '../components/ui';
import { actionBoardData } from '../data';
import { Sparkles, Calendar, User, MoreHorizontal } from 'lucide-react';

export default function ActionBoard() {
  const [view, setView] = useState<'kanban' | 'table'>('kanban');

  const columns = [
    { id: 'notStarted', title: 'Not Started', count: 8, items: actionBoardData.notStarted },
    { id: 'assigned', title: 'Assigned', count: 12, items: actionBoardData.assigned },
    { id: 'inProgress', title: 'In Progress', count: 6, items: actionBoardData.inProgress },
    { id: 'resolved', title: 'Resolved', count: 24, items: actionBoardData.resolved }
  ];

  return (
    <div className="flex-col gap-6 h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="h1">Principal Action Board</h1>
          <div className="flex items-center gap-2 px-3 py-1 bg-surface border border-border" style={{ borderRadius: '16px', color: 'var(--color-watch)', borderColor: 'var(--color-watch)' }}>
            <Sparkles size={14} />
            <span style={{ fontSize: '12px', fontWeight: 500 }}>Auto-recommended (3 new)</span>
            <Chip text="V2" status="watch" style={{ border: '1px solid var(--color-watch)', background: 'transparent', padding: '0 4px', fontSize: '10px' }} />
          </div>
        </div>
        
        <div className="flex items-center" style={{ backgroundColor: 'var(--color-surface)', padding: '4px', borderRadius: '8px' }}>
          <button 
            onClick={() => setView('table')}
            style={{ padding: '6px 12px', borderRadius: '4px', fontSize: '13px', fontWeight: 500, border: 'none', backgroundColor: view === 'table' ? 'white' : 'transparent', boxShadow: view === 'table' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', cursor: 'pointer', transition: 'all 0.2s' }}
          >
            Table
          </button>
          <button 
            onClick={() => setView('kanban')}
            style={{ padding: '6px 12px', borderRadius: '4px', fontSize: '13px', fontWeight: 500, border: 'none', backgroundColor: view === 'kanban' ? 'white' : 'transparent', boxShadow: view === 'kanban' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', cursor: 'pointer', transition: 'all 0.2s' }}
          >
            Kanban
          </button>
        </div>
      </div>

      {view === 'kanban' ? (
        <div className="flex gap-4" style={{ flex: 1, overflowX: 'auto', minHeight: 0 }}>
          {columns.map(col => (
            <div key={col.id} className="flex-col gap-4" style={{ width: '320px', flexShrink: 0, backgroundColor: 'var(--color-surface)', borderRadius: '8px', padding: '16px', height: '100%', overflowY: 'auto' }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="h3" style={{ fontSize: '14px' }}>{col.title}</h3>
                  <Chip text={col.count.toString()} status="neutral" />
                </div>
                <Button variant="ghost" style={{ padding: '4px', height: 'auto' }}><MoreHorizontal size={16} /></Button>
              </div>

              <div className="flex-col gap-3">
                {col.items.map(item => (
                  <Card key={item.id} className="flex-col gap-3" style={{ padding: '16px', cursor: 'pointer', backgroundColor: 'white' }}>
                    <div className="flex items-start gap-2">
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', marginTop: '6px', backgroundColor: item.severity === 'High' ? 'var(--color-risk)' : item.severity === 'Medium' ? 'var(--color-watch)' : 'var(--color-healthy)' }} />
                      <div style={{ fontWeight: 500, fontSize: '14px', lineHeight: 1.4 }}>{item.title}</div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-2 pt-3" style={{ borderTop: '1px dashed var(--color-border)' }}>
                      <div className="flex items-center gap-1 caption text-secondary">
                        <User size={14} /> {item.assigned}
                      </div>
                      <div className="flex items-center gap-1 caption text-secondary">
                        <Calendar size={14} /> {item.due}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Card className="flex items-center justify-center p-12 text-secondary">
          Table view coming soon
        </Card>
      )}
    </div>
  );
}
