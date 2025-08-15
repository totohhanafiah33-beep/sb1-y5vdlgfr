import React from 'react';
import { 
  BarChart3, 
  FileText, 
  Users, 
  UserCheck, 
  BookOpen, 
  Banknote,
  TrendingUp,
  AlertCircle,
  GraduationCap,
  Briefcase,
  Folder,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  activeModule: string;
  setActiveModule: (module: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeModule, setActiveModule }) => {
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'laporan-kegiatan', label: 'Laporan Kegiatan', icon: FileText },
    { id: 'identitas-kmp', label: 'Identitas KMP', icon: Users },
    { id: 'anggota-rt', label: 'Anggota Rumah Tangga', icon: UserCheck },
    { id: 'kegiatan-p2k2', label: 'Kegiatan P2K2/FDS', icon: BookOpen },
    { id: 'pencairan-bansos', label: 'Pencairan Bansos', icon: Banknote },
    { id: 'input-pemberdayaan', label: 'Input Pemberdayaan', icon: TrendingUp },
    { id: 'log-box', label: 'Log Box Permasalahan', icon: AlertCircle },
    { id: 'graduasi-kmp', label: 'Graduasi KMP', icon: GraduationCap },
    { id: 'bisnis-proses', label: 'Bisnis Proses PKH', icon: Briefcase },
    { id: 'manajemen-berkas', label: 'Manajemen Berkas', icon: Folder },
  ];

  return (
    <div className={`bg-slate-900 text-white transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'} relative`}>
      {/* Header */}
      <div className="p-4 border-b border-slate-800">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div>
              <h1 className="text-lg font-bold text-blue-400">SISDATA KMP</h1>
              <p className="text-xs text-slate-400">Pasjam PKH</p>
            </div>
          )}
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 hover:bg-slate-800 rounded-md transition-colors"
          >
            {isCollapsed ? <Menu size={20} /> : <X size={20} />}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              className={`w-full flex items-center px-4 py-3 text-left transition-all duration-200 hover:bg-slate-800 ${
                activeModule === item.id 
                  ? 'bg-blue-600 border-r-2 border-orange-500 text-white shadow-lg' 
                  : 'text-slate-300'
              }`}
            >
              <Icon size={20} className="flex-shrink-0" />
              {!isCollapsed && (
                <span className="ml-3 text-sm font-medium truncate">
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      {!isCollapsed && (
        <div className="absolute bottom-0 w-full p-4 border-t border-slate-800">
          <div className="text-xs text-slate-400 text-center">
            <p>© 2025 SISDATA KMP</p>
            <p>Version 1.0</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;