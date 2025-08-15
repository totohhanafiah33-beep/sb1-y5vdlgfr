import React from 'react';
import { Users, TrendingUp, FileText, AlertCircle } from 'lucide-react';

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Total KMP Aktif',
      value: '202',
      change: '+5.2%',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'KMP Non Aktif',
      value: '28',
      change: '-2.1%',
      icon: AlertCircle,
      color: 'bg-red-500',
    },
    {
      title: 'Total Kelompok',
      value: '12',
      change: '0%',
      icon: TrendingUp,
      color: 'bg-green-500',
    },
    {
      title: 'Laporan Bulan Ini',
      value: '45',
      change: '+12%',
      icon: FileText,
      color: 'bg-orange-500',
    },
  ];

  const kelompokStats = [
    { kelompok: 'Mekar-1', total: 22, aktif: 20, nonAktif: 2 },
    { kelompok: 'Mekar-2', total: 14, aktif: 13, nonAktif: 1 },
    { kelompok: 'Mekar-3', total: 18, aktif: 18, nonAktif: 0 },
    { kelompok: 'Mekar-4', total: 18, aktif: 17, nonAktif: 1 },
    { kelompok: 'Mekar-5', total: 12, aktif: 12, nonAktif: 0 },
    { kelompok: 'Mekar-6', total: 17, aktif: 16, nonAktif: 1 },
    { kelompok: 'Mekar-7', total: 16, aktif: 15, nonAktif: 1 },
    { kelompok: 'Mekar-8', total: 22, aktif: 21, nonAktif: 1 },
    { kelompok: 'Mekar-9', total: 11, aktif: 11, nonAktif: 0 },
    { kelompok: 'Mekar-10', total: 16, aktif: 15, nonAktif: 1 },
    { kelompok: 'Mekar-11', total: 18, aktif: 16, nonAktif: 2 },
    { kelompok: 'Mekar-12', total: 13, aktif: 13, nonAktif: 0 },
  ];

  const recentActivities = [
    { activity: 'Laporan P2K2 Kelompok Mekar-1', time: '2 jam lalu', status: 'completed' },
    { activity: 'Input Pemberdayaan - ACAH CHARIAH', time: '4 jam lalu', status: 'pending' },
    { activity: 'Pencairan Bansos Periode 2024-4', time: '6 jam lalu', status: 'completed' },
    { activity: 'Graduasi KMP - 3 Peserta', time: '1 hari lalu', status: 'completed' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Dashboard SISDATA KMP</h1>
        <p className="text-blue-100">Sistem Informasi Data Keluarga Penerima Manfaat - Pasirjambu</p>
        <div className="mt-4 text-sm">
          <p>Tanggal: {new Date().toLocaleDateString('id-ID', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className={`text-sm mt-1 ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change} dari bulan lalu
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon size={24} className="text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Kelompok Stats */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistik per Kelompok</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {kelompokStats.map((item, index) => (
              <div key={index} className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{item.kelompok}</p>
                  <p className="text-sm text-gray-600">Total: {item.total} KMP</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-green-600">{item.aktif} Aktif</p>
                  <p className="text-sm text-red-600">{item.nonAktif} Non Aktif</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Aktivitas Terbaru</h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                <div className={`w-3 h-3 rounded-full ${
                  activity.status === 'completed' ? 'bg-green-500' : 'bg-yellow-500'
                }`}></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.activity}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  activity.status === 'completed' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {activity.status === 'completed' ? 'Selesai' : 'Proses'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Aksi Cepat</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors text-left">
            <FileText className="text-blue-600 mb-2" size={24} />
            <p className="font-medium text-blue-900">Tambah Laporan</p>
            <p className="text-sm text-blue-700">Buat laporan kegiatan baru</p>
          </button>
          <button className="p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors text-left">
            <Users className="text-green-600 mb-2" size={24} />
            <p className="font-medium text-green-900">Input KMP Baru</p>
            <p className="text-sm text-green-700">Tambah data KMP baru</p>
          </button>
          <button className="p-4 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors text-left">
            <TrendingUp className="text-orange-600 mb-2" size={24} />
            <p className="font-medium text-orange-900">Export Data</p>
            <p className="text-sm text-orange-700">Unduh laporan dalam Excel</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;