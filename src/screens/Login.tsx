import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Chip } from '../components/ui';

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center h-full w-full bg-surface" style={{ height: '100vh' }}>
      <Card className="flex-col" style={{ width: '480px', height: '420px', padding: '32px' }}>
        <div className="flex-col items-center justify-center gap-2 mb-6 text-center">
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-primary-navy)' }}>Pathwisse</div>
          <h2 className="h2">Sign in to Pathwisse</h2>
        </div>

        <div className="flex gap-4 mb-4">
          <Button variant="secondary" className="w-full flex justify-center gap-2">
            Google
          </Button>
          <Button variant="secondary" className="w-full flex justify-center gap-2">
            Microsoft
          </Button>
        </div>

        <div className="flex items-center gap-4 mb-4">
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--color-border)' }} />
          <span className="caption">or</span>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--color-border)' }} />
        </div>

        <div className="flex-col gap-4 mb-6">
          <div className="flex-col gap-2">
            <label className="caption" style={{ fontWeight: 500 }}>Email</label>
            <input type="email" placeholder="principal@sunrise.edu" style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--color-border)' }} />
          </div>
          <div className="flex-col gap-2">
            <label className="caption" style={{ fontWeight: 500 }}>Password</label>
            <input type="password" placeholder="••••••••" style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--color-border)' }} />
          </div>
        </div>

        <Button className="w-full justify-center mb-6" onClick={() => navigate('/')}>Continue</Button>

        <div className="flex justify-center mt-auto">
          <Chip text="Signed in as Principal" status="info" />
        </div>
      </Card>
    </div>
  );
}
