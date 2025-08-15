import React, { useState } from 'react';
import { Plus, Search, Calendar, Users, MapPin, Download, Edit, Trash2 } from 'lucide-react';
import Modal from './ui/Modal';
import FormInput from './ui/FormInput';

interface P2K2Data {
  id: number;
  tanggal: string;
  bulanTahun: string;
  modul: string;
  sesi: string;
  kelompok: string;
  jumlahAnggota: number;
  lokasiPertemuan: string;
  alamat: string;
  rt: string;
  rw: string;
  geotagging: string;
  fotoKegiatan: string;
  catatan: string;
  kehadiran: {
    hadir: number;
    tidakHadir: number;
    persentase: number;
    peserta: Array<{
      nama: string;
      status: 'Hadir' | 'Tidak Hadir';
      alasan?: string;
    }>;
  };
}

const KegiatanP2K2: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState<P2K2Data | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [modulFilter, setModulFilter] = useState('');
  const [kelompokFilter, setKelompokFilter] = useState('');
  const [data, setData] = useState<P2K2Data[]>([
    {
      id: 1,
      tanggal: '2025-01-15',
      bulanTahun: 'Januari 2025',
      modul: 'Pendidikan Dan Pengasuhan Anak',
      sesi: 'Menjadi orang tua yang lebih baik',
      kelompok: 'Mekar-1',
      jumlahAnggota: 20,
      lokasiPertemuan: 'Balai Desa Mekarsari',
      alamat: 'Jl. Raya Mekarsari No. 1',
      rt: '001',
      rw: '001',
      geotagging: '-7.0456, 107.5908',
      fotoKegiatan: 'p2k2-mekar1-jan2025.jpg',
      catatan: 'Pertemuan berjalan lancar, peserta antusias',
      kehadiran: {
        hadir: 18,
        tidakHadir: 2,
        persentase: 90,
        peserta: [
          { nama: 'ACAH CHARIAH', status: 'Hadir' },
          { nama: 'ALIS MARLINA', status: 'Hadir' },
          { nama: 'ANTI SRIKANTI', status: 'Tidak Hadir', alasan: 'Sakit' }
        ]
      }
    }
  ]);

  const [formData, setFormData] = useState({
    tanggal: '',
    modul: '',
    sesi: '',
    kelompok: '',
    jumlahAnggota: 0,
    lokasiPertemuan: '',
    alamat: '',
    rt: '001',
    rw: '001',
    geotagging: '',
    fotoKegiatan: '',
    catatan: ''
  });

  const modulOptions = {
    'Pendidikan Dan Pengasuhan Anak': [
      'Menjadi orang tua yang lebih baik',
      'Memahami perilaku anak',
      'Memahami cara anak usia dini belajar',
      'Membantu anak sukses di sekolah'
    ],
    'Pengelolaan Keuangan': [
      'Mengelola keuangan keluarga',
      'Cermat meminjam dan menabung',
      'Memulai usaha'
    ],
    'Kesehatan': [
      '1000 Hari Kehidupan',
      'Anak dan Balita',
      'Higinitas, Sanitasi dan Penyakit'
    ],
    'Perlindungan Anak': [
      'Pencegahan Kekerasan terhadap anak',
      'Pencegahan Penelantaran dan Eksploitasi anak'
    ],
    'Kesejahteraan Sosial': [
      'Perlindungan penyandang Disabilitas',
      'Kesejateraan Lansia'
    ],
    'Stunting': [
      'Kebijakan Pencegahan dan Penanganan Stunting bagi SDM Kesos',
      'Permasalahan Stunting',
      'Pencegahan dan Penanganan Stunting Melalui Pemenuhan Kesejahteraan Ibu Hamil',
      'Pencegahan dan Penanganan Stunting Melalui Pemenuhan Kesejahteraan Bayi Baru Lahir dan Ibu Menyusui',
      'Pencegahan dan Penanganan Stunting Melalui Pemberian Stimulasi pada Anak',
      'Pemanfaatan Bantuan Sosial dalam Pemenuhan Gizi Anak Usia Dini dan Ibu Hamil',
      'Pencegahan dan Penanganan Stunting Melalui Kebersihan Diri dan Lingkungan',
      'Mendukung Pemetaan Potensi Keluarga dan Rencana Aksi Dalam Pencegahan dan Penanganan Stunting'
    ]
  };

  const kelompokOptions = ['Mekar-1', 'Mekar-2', 'Mekar-3', 'Mekar-4', 'Mekar-5', 'Mekar-6', 'Mekar-7', 'Mekar-8', 'Mekar-9', 'Mekar-10', 'Mekar-11', 'Mekar-12'];

  const filteredData = data.filter(item => {
    const matchesSearch = 
      item.modul.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sesi.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.kelompok.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesModul = !modulFilter || item.modul === modulFilter;
    const matchesKelompok = !kelompokFilter || item.kelompok === kelompokFilter;
    
    return matchesSearch && matchesModul && matchesKelompok;
  });

  const getPersentaseColor = (persentase: number) => {
    if (persentase >= 80) return 'text-green-600 bg-green-100';
    if (persentase >= 50) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const bulanTahun = new Date(formData.tanggal).toLocaleDateString('id-ID', { 
      year: 'numeric', 
      month: 'long' 
    });
    
    if (editingData) {
      setData(data.map(item => 
        item.id === editingData.id 
          ? { 
              ...editingData, 
              ...formData, 
              bulanTahun,
              kehadiran: editingData.kehadiran 
            }
          : item
      ));
    } else {
      const newData: P2K2Data = {
        id: Date.now(),
        ...formData,
        bulanTahun,
        kehadiran: {
          hadir: 0,
          tidakHadir: 0,
          persentase: 0,
          peserta: []
        }
      };
      setData([...data, newData]);
    }
    
    setIsModalOpen(false);
    setEditingData(null);
    resetFormData();
  };

  const resetFormData = () => {
    setFormData({
      tanggal: '',
      modul: '',
      sesi: '',
      kelompok: '',
      jumlahAnggota: 0,
      lokasiPertemuan: '',
      alamat: '',
      rt: '001',
      rw: '001',
      geotagging: '',
      fotoKegiatan: '',
      catatan: ''
    });
  };

  const handleEdit = (item: P2K2Data) => {
    setEditingData(item);
    setFormData({
      tanggal: item.tanggal,
      modul: item.modul,
      sesi: item.sesi,
      kelompok: item.kelompok,
      jumlahAnggota: item.jumlahAnggota,
      lokasiPertemuan: item.lokasiPertemuan,
      alamat: item.alamat,
      rt: item.rt,
      rw: item.rw,
      geotagging: item.geotagging,
      fotoKegiatan: item.fotoKegiatan,
      catatan: item.catatan
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus kegiatan ini?')) {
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
          <h1 className="text-2xl font-bold text-gray-900">Kegiatan P2K2/FDS</h1>
          <p className="text-gray-600">Kelola kegiatan P2K2 dengan tracking kehadiran peserta</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-4 sm:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Tambah Kegiatan</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Cari modul, sesi, atau kelompok..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <select
            value={modulFilter}
            onChange={(e) => setModulFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Semua Modul</option>
            {Object.keys(modulOptions).map(modul => (
              <option key={modul} value={modul}>{modul}</option>
            ))}
          </select>

          <select
            value={kelompokFilter}
            onChange={(e) => setKelompokFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Semua Kelompok</option>
            {kelompokOptions.map(kelompok => (
              <option key={kelompok} value={kelompok}>{kelompok}</option>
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
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <Calendar className="text-blue-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Kegiatan</h3>
              <p className="text-3xl font-bold text-blue-600 mt-1">{data.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <Users className="text-green-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Rata-rata Kehadiran</h3>
              <p className="text-3xl font-bold text-green-600 mt-1">
                {data.length > 0 
                  ? Math.round(data.reduce((sum, item) => sum + item.kehadiran.persentase, 0) / data.length)
                  : 0
                }%
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <MapPin className="text-orange-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Kegiatan Bulan Ini</h3>
              <p className="text-3xl font-bold text-orange-600 mt-1">
                {data.filter(item => {
                  const itemMonth = new Date(item.tanggal).getMonth();
                  const currentMonth = new Date().getMonth();
                  return itemMonth === currentMonth;
                }).length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <Users className="text-purple-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Peserta</h3>
              <p className="text-3xl font-bold text-purple-600 mt-1">
                {data.reduce((sum, item) => sum + item.jumlahAnggota, 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Modul & Sesi</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kelompok</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Anggota</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kehadiran</th>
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
                    <div className="text-sm font-medium text-gray-900">{item.modul}</div>
                    <div className="text-sm text-gray-500">{item.sesi}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                      {item.kelompok}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.jumlahAnggota} orang
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPersentaseColor(item.kehadiran.persentase)}`}>
                        {item.kehadiran.persentase}%
                      </span>
                      <div className="ml-2 text-sm text-gray-500">
                        {item.kehadiran.hadir}/{item.kehadiran.hadir + item.kehadiran.tidakHadir}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{item.lokasiPertemuan}</div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <MapPin size={12} className="mr-1" />
                      {item.geotagging}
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
          resetFormData();
        }}
        title={editingData ? 'Edit Kegiatan P2K2' : 'Tambah Kegiatan P2K2'}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Informasi Kegiatan */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">Informasi Kegiatan</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                label="Tanggal"
                type="date"
                value={formData.tanggal}
                onChange={(e) => setFormData({...formData, tanggal: e.target.value})}
                required
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Modul</label>
                <select
                  value={formData.modul}
                  onChange={(e) => setFormData({...formData, modul: e.target.value, sesi: ''})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Pilih Modul</option>
                  {Object.keys(modulOptions).map(modul => (
                    <option key={modul} value={modul}>{modul}</option>
                  ))}
                </select>
              </div>

              {formData.modul && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sesi</label>
                  <select
                    value={formData.sesi}
                    onChange={(e) => setFormData({...formData, sesi: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="">Pilih Sesi</option>
                    {modulOptions[formData.modul as keyof typeof modulOptions]?.map(sesi => (
                      <option key={sesi} value={sesi}>{sesi}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Kelompok</label>
                <select
                  value={formData.kelompok}
                  onChange={(e) => setFormData({...formData, kelompok: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Pilih Kelompok</option>
                  {kelompokOptions.map(kelompok => (
                    <option key={kelompok} value={kelompok}>{kelompok}</option>
                  ))}
                </select>
              </div>

              <FormInput
                label="Jumlah Anggota"
                type="number"
                value={formData.jumlahAnggota.toString()}
                onChange={(e) => setFormData({...formData, jumlahAnggota: parseInt(e.target.value) || 0})}
                required
              />
            </div>
          </div>

          {/* Lokasi */}
          <div>
            <h4 className="text-md font-medium text-gray-900 mb-4">Lokasi Kegiatan</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                label="Lokasi Pertemuan"
                type="text"
                value={formData.lokasiPertemuan}
                onChange={(e) => setFormData({...formData, lokasiPertemuan: e.target.value})}
                required
              />
              
              <FormInput
                label="Alamat"
                type="text"
                value={formData.alamat}
                onChange={(e) => setFormData({...formData, alamat: e.target.value})}
                required
              />

              <FormInput
                label="RT"
                type="text"
                value={formData.rt}
                onChange={(e) => setFormData({...formData, rt: e.target.value})}
                maxLength={3}
                required
              />

              <FormInput
                label="RW"
                type="text"
                value={formData.rw}
                onChange={(e) => setFormData({...formData, rw: e.target.value})}
                maxLength={3}
                required
              />

              <FormInput
                label="Geotagging (koordinat)"
                type="text"
                value={formData.geotagging}
                onChange={(e) => setFormData({...formData, geotagging: e.target.value})}
                placeholder="Contoh: -7.0456, 107.5908"
                required
              />

              <FormInput
                label="Photo Kegiatan"
                type="file"
                accept="image/*"
                onChange={(e) => setFormData({...formData, fotoKegiatan: e.target.value})}
                required
              />
            </div>
          </div>

          {/* Catatan */}
          <FormInput
            label="Catatan"
            type="textarea"
            value={formData.catatan}
            onChange={(e) => setFormData({...formData, catatan: e.target.value})}
            rows={4}
            placeholder="Catatan tambahan tentang kegiatan..."
          />

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                setEditingData(null);
                resetFormData();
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

export default KegiatanP2K2;