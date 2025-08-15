import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LaporanKegiatan from './components/LaporanKegiatan';
import IdentitasKMP from './components/IdentitasKMP';
import AnggotaRT from './components/AnggotaRT';
import KegiatanP2K2 from './components/KegiatanP2K2';
import PencairanBansos from './components/PencairanBansos';
import InputPemberdayaan from './components/InputPemberdayaan';
import LogBoxPermasalahan from './components/LogBoxPermasalahan';
import GraduasiKMP from './components/GraduasiKMP';
import BisnisProses from './components/BisnisProses';
import ManajemenBerkas from './components/ManajemenBerkas';

function App() {
  const [activeModule, setActiveModule] = useState('dashboard');

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <Dashboard />;
      case 'laporan-kegiatan':
        return <LaporanKegiatan />;
      case 'identitas-kmp':
        return <IdentitasKMP />;
      case 'anggota-rt':
        return <AnggotaRT />;
      case 'kegiatan-p2k2':
        return <KegiatanP2K2 />;
      case 'pencairan-bansos':
        return <PencairanBansos />;
      case 'input-pemberdayaan':
        return <InputPemberdayaan />;
      case 'log-box':
        return <LogBoxPermasalahan />;
      case 'graduasi-kmp':
        return <GraduasiKMP />;
      case 'bisnis-proses':
        return <BisnisProses />;
      case 'manajemen-berkas':
        return <ManajemenBerkas />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeModule={activeModule} setActiveModule={setActiveModule} />
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          {renderActiveModule()}
        </div>
      </main>
    </div>
  );
}

export default App;