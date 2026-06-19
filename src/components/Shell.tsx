import React from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, GraduationCap, Briefcase, BarChart2, CheckSquare, Bell, Settings, Search, ChevronDown } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { id: 'departments', label: 'Departments', icon: BookOpen, path: '/departments' },
  { id: 'students', label: 'Students', icon: Users, path: '/students' },
  { id: 'faculty', label: 'Faculty', icon: GraduationCap, path: '/faculty' },
  { id: 'academics', label: 'Academics', icon: BookOpen, path: '/academics' },
  { id: 'career', label: 'Career & Placement', icon: Briefcase, path: '/career' },
  { id: 'reports', label: 'Reports', icon: BarChart2, path: '/reports' },
  { id: 'actions', label: 'Action Board', icon: CheckSquare, path: '/actions' },
  { id: 'announcements', label: 'Announcements', icon: Bell, path: '/announcements' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
];

export const Shell: React.FC = () => {
  const location = useLocation();

  const getBreadcrumb = () => {
    const path = location.pathname;
    if (path === '/') return 'Institution Command Center';
    const item = NAV_ITEMS.find(n => path.startsWith(n.path) && n.path !== '/');
    if (item) {
      if (path === '/departments/bca') return 'Departments / BCA';
      return item.label;
    }
    return 'Pathwisse';
  };

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ padding: '24px', fontSize: '20px', fontWeight: 600 }}>Pathwisse</div>
        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {NAV_ITEMS.map(item => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link 
                key={item.id} 
                to={item.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 24px',
                  color: 'white',
                  textDecoration: 'none',
                  backgroundColor: isActive ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                  borderLeft: isActive ? '3px solid white' : '3px solid transparent',
                  opacity: isActive ? 1 : 0.7
                }}
              >
                <item.icon size={18} />
                <span style={{ fontSize: '14px', fontWeight: isActive ? 500 : 400 }}>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Topbar */}
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="h3">{getBreadcrumb()}</span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '10px', color: 'var(--color-text-secondary)' }} />
              <input 
                type="text" 
                placeholder="Search students, faculty, departments…" 
                style={{
                  width: '320px',
                  height: '36px',
                  paddingLeft: '36px',
                  borderRadius: '6px',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-surface)',
                  fontSize: '14px'
                }}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <span style={{ fontSize: '14px', fontWeight: 500 }}>Sunrise Institute of Technology</span>
              <ChevronDown size={16} />
            </div>
            <Bell size={20} style={{ color: 'var(--color-text-secondary)', cursor: 'pointer' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--color-primary-navy)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 600 }}>RM</div>
              <span style={{ fontSize: '14px', fontWeight: 500 }}>Dr. R. Menon · Principal</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="page-container">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
