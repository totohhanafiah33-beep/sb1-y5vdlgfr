import React, { useState } from 'react';
import { Plus, Search, Download, Edit, Trash2, Calendar, MapPin } from 'lucide-react';
import Modal from './ui/Modal';
import FormInput from './ui/FormInput';

interface LaporanData {
  id: number;
  tanggal: string;
  aktivitas: string;
  keterangan: string;
  fotoKegiatan: string;
  lokasiGeotagging: string;
}

const LaporanKegiatan: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState<LaporanData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [activityFilter, setActivityFilter] = useState('');
  const [data, setData] = useState<LaporanData[]>([
    {
      id: 1,
      tanggal: '2025-01-15',
      aktivitas: 'Melaksanakan Pertemuan Peningkatan Kemampuan Keluarga (P2K2)',
      keterangan: 'Pertemuan kelompok Mekar-1 dengan tema pengelolaan keuangan keluarga',
      fotoKegiatan: 'kegiatan-p2k2-mekar1.jpg',
      lokasiGeotagging: '-7.0456, 107.5908'
    },
    {
      id: 2,
      tanggal: '2025-01-14',
      aktivitas: 'Melakukan Pemberdayaan KPM',
      keterangan: 'Pendampingan usaha mikro kelompok ibu-ibu RT 03',
      fotoKegiatan: 'pemberdayaan-rt03.jpg',
      lokasiGeotagging: '-7.0458, 107.5912'
    }
  ]);

  const [formData, setFormData] = useState({
    tanggal: '',
    aktivitas: '',
    keterangan: '',
    fotoKegiatan: '',
    lokasiGeotagging: ''
  });

  const aktivitasOptions = [
    'Melaksanakan Respon Kasus/Pengaduan',
    'Melaksanakan Verifikasi Komitmen',
    'Melaksanakan Pertemuan Peningkatan Kemampuan Keluarga (P2K2)',
    'Melaksanakan Rekonsiliasi Penyaluran Bantuan Sosial',
    'Melaksanakan Monitoring/Pemantauan Penyaluran Bantuan Sosial',
    'Melaksanakan Pemutakhiran Data',
    'Melaksanakan Resertifikasi',
    'Melaksanakan Tindak Lanjut Hasil Pemeriksaan (TLHP)',
    'Melaksanakan Peningkatan Kapasitas SDM',
    'Melakukan Pemberdayaan KPM',
    'Melakukan Evaluasi Kinerja SDM',
    'Melakukan Graduasi KPM',
    'Menyusun Rencana Kerja Kegiatan',
    'Melaksanakan Pengendalian dan Pengawasan',
    'Melakukan Pemetaan Sumber Daya',
    'Melaksanakan Rapat/Koordinasi',
    'Menyusun Pelaporan',
    'TUGAS LAINNYA'
  ];

  const filteredData = data.filter(item => {
    const matchesSearch = 
      item.aktivitas.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.keterangan.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDate = !dateFilter || item.tanggal === dateFilter;
    const matchesActivity = !activityFilter || item.aktivitas === activityFilter;
    
    return matchesSearch && matchesDate && matchesActivity;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingData) {
      setData(data.map(item => 
        item.id === editingData.id 
          ? { ...editingData, ...formData }
          : item
      ));
    } else {
      const newData: LaporanData = {
        id: Date.now(),
        ...formData
      };
      setData([...data, newData]);
    }
    
    setIsModalOpen(false);
    setEditingData(null);
    setFormData({
      tanggal: '',
      aktivitas: '',
      keterangan: '',
      fotoKegiatan: '',
      lokasiGeotagging: ''
    });
  };

  const handleEdit = (item: LaporanData) => {
    setEditingData(item);
    setFormData({
      tanggal: item.tanggal,
      aktivitas: item.aktivitas,
      keterangan: item.keterangan,
      fotoKegiatan: item.fotoKegiatan,
      lokasiGeotagging: item.lokasiGeotagging
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus laporan ini?')) {
      setData(data.filter(item => item.id !== id));
    }
  };

  const handleExport = () => {
    alert('Export ke Excel berhasil! (Demo mode)');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Laporan Kegiatan</h1>
          <p className="text-gray-600">Kelola laporan kegiatan pendamping PKH</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-4 sm:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Tambah Laporan</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Cari aktivitas atau keterangan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />

          <select
            value={activityFilter}
            onChange={(e) => setActivityFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Semua Aktivitas</option>
            {aktivitasOptions.map(aktivitas => (
              <option key={aktivitas} value={aktivitas}>{aktivitas}</option>
            ))}
          </select>

          <button
            onClick={handleExport}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
          >
            <Download size={20} />
            <span>Export Excel</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Total Laporan</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">{data.length}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Bulan Ini</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {data.filter(item => new Date(item.tanggal).getMonth() === new Date().getMonth()).length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Minggu Ini</h3>
          <p className="text-3xl font-bold text-orange-600 mt-2">
            {data.filter(item => {
              const itemDate = new Date(item.tanggal);
              const today = new Date();
              const oneWeekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
              return itemDate >= oneWeekAgo && itemDate <= today;
            }).length}
          </p>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aktivitas</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Keterangan</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Foto</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lokasi</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Calendar size={16} className="text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">
                        {new Date(item.tanggal).toLocaleDateString('id-ID')}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900 max-w-xs truncate" title={item.aktivitas}>
                      {item.aktivitas}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-xs truncate" title={item.keterangan}>
                      {item.keterangan}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-blue-600 cursor-pointer hover:text-blue-800">
                      {item.fotoKegiatan}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin size={16} className="mr-1" />
                      {item.lokasiGeotagging}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingData(null);
          setFormData({
            tanggal: '',
            aktivitas: '',
            keterangan: '',
            fotoKegiatan: '',
            lokasiGeotagging: ''
          });
        }}
        title={editingData ? 'Edit Laporan Kegiatan' : 'Tambah Laporan Kegiatan'}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInput
              label="Tanggal Kegiatan"
              type="date"
              value={formData.tanggal}
              onChange={(e) => setFormData({...formData, tanggal: e.target.value})}
              required
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Aktivitas/Kegiatan <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.aktivitas}
                onChange={(e) => setFormData({...formData, aktivitas: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Pilih Aktivitas</option>
                {aktivitasOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>

          <FormInput
            label="Keterangan"
            type="textarea"
            value={formData.keterangan}
            onChange={(e) => setFormData({...formData, keterangan: e.target.value})}
            rows={4}
            required
            placeholder="Deskripsikan kegiatan yang dilakukan..."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInput
              label="Foto Kegiatan"
              type="file"
              accept="image/*"
              onChange={(e) => setFormData({...formData, fotoKegiatan: e.target.value})}
              required
            />
            
            <FormInput
              label="Lokasi Foto Kegiatan (Geotagging)"
              type="text"
              value={formData.lokasiGeotagging}
              onChange={(e) => setFormData({...formData, lokasiGeotagging: e.target.value})}
              placeholder="Contoh: -7.0456, 107.5908"
              required
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                setEditingData(null);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              {editingData ? 'Update' : 'Simpan'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default LaporanKegiatan;