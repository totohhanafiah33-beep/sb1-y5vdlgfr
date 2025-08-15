import React, { useState } from 'react';
import { Plus, Search, Download, Edit, Trash2, GraduationCap, Calendar, FileText } from 'lucide-react';
import Modal from './ui/Modal';
import FormInput from './ui/FormInput';

interface GraduasiData {
  id: number;
  no: number;
  tanggal: string;
  hari: string;
  status: string;
  pilihGraduasi: string;
  tahunGraduasi: string;
  alasanGraduasi: string;
  // Data KMP
  namaPengurus: string;
  nik: string;
  noKK: string;
  alamat: string;
  rt: string;
  rw: string;
  desaKelurahan: string;
  tanggalLahir: string;
  usia: number;
  tanggalMeninggal?: string;
  // Upload Berkas
  suketKematian: string;
  suketLainnya: string;
  kartuKeluarga: string;
  ktp: string;
  beritaAcaraGraduasi: string;
  dokHomeVisit: string;
  tanggalLapSIKNG: string;
  tanggalLinkKabupaten: string;
  // Ganti Pengurus
  namaPengganti?: string;
  nikPengganti?: string;
  statusDiKeluarga?: string;
  dokumenPengganti?: string;
  ktpPengganti?: string;
  kartuKeluargaPengganti?: string;
}

const GraduasiKMP: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState<GraduasiData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [graduasiFilter, setGraduasiFilter] = useState('');
  const [tahunFilter, setTahunFilter] = useState('');
  const [data, setData] = useState<GraduasiData[]>([
    {
      id: 1,
      no: 1,
      tanggal: '2024-12-15',
      hari: 'Minggu',
      status: 'Non-Aktif',
      pilihGraduasi: 'Alamiah',
      tahunGraduasi: '2024',
      alasanGraduasi: 'Peserta meninggal dunia',
      namaPengurus: 'SITI ROHANI',
      nik: '3204384107450051',
      noKK: '3204382507120055',
      alamat: 'KP. TEGAL LEGA',
      rt: '003',
      rw: '013',
      desaKelurahan: 'MEKARSARI',
      tanggalLahir: '1945-07-11',
      usia: 79,
      tanggalMeninggal: '2024-12-10',
      suketKematian: 'surat_kematian_siti.pdf',
      suketLainnya: '',
      kartuKeluarga: 'kk_siti.pdf',
      ktp: 'ktp_siti.pdf',
      beritaAcaraGraduasi: 'ba_graduasi_siti.pdf',
      dokHomeVisit: 'home_visit_siti.pdf',
      tanggalLapSIKNG: '2024-12-16',
      tanggalLinkKabupaten: '2024-12-17',
      namaPengganti: 'AHMAD ROHANI',
      nikPengganti: '3204381234567890',
      statusDiKeluarga: 'Anak',
      dokumenPengganti: 'dokumen_ahmad.pdf',
      ktpPengganti: 'ktp_ahmad.pdf',
      kartuKeluargaPengganti: 'kk_baru_ahmad.pdf'
    }
  ]);

  const [formData, setFormData] = useState({
    tanggal: '',
    hari: '',
    status: 'Aktif',
    pilihGraduasi: 'Mandiri',
    tahunGraduasi: new Date().getFullYear().toString(),
    alasanGraduasi: '',
    namaPengurus: '',
    nik: '',
    noKK: '',
    alamat: '',
    rt: '',
    rw: '',
    desaKelurahan: 'MEKARSARI',
    tanggalLahir: '',
    tanggalMeninggal: '',
    suketKematian: '',
    suketLainnya: '',
    kartuKeluarga: '',
    ktp: '',
    beritaAcaraGraduasi: '',
    dokHomeVisit: '',
    tanggalLapSIKNG: '',
    tanggalLinkKabupaten: '',
    namaPengganti: '',
    nikPengganti: '',
    statusDiKeluarga: '',
    dokumenPengganti: '',
    ktpPengganti: '',
    kartuKeluargaPengganti: ''
  });

  const statusOptions = ['Aktif', 'Non-Aktif'];
  const graduasiOptions = ['Mandiri', 'Alamiah', 'Lainnya'];
  const statusKeluargaOptions = ['Anak', 'Istri', 'Suami', 'Saudara', 'Lainnya'];
  const hariOptions = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

  const filteredData = data.filter(item => {
    const matchesSearch = 
      item.namaPengurus.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.nik.includes(searchTerm) ||
      item.noKK.includes(searchTerm);
    const matchesGraduasi = !graduasiFilter || item.pilihGraduasi === graduasiFilter;
    const matchesTahun = !tahunFilter || item.tahunGraduasi === tahunFilter;
    
    return matchesSearch && matchesGraduasi && matchesTahun;
  });

  const calculateAge = (birthDate: string) => {
    if (!birthDate) return 0;
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    
    return age;
  };

  const getDayName = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    return days[date.getDay()];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const usia = calculateAge(formData.tanggalLahir);
    const hari = getDayName(formData.tanggal);
    
    if (editingData) {
      setData(data.map(item => 
        item.id === editingData.id 
          ? { ...editingData, ...formData, usia, hari }
          : item
      ));
    } else {
      const newData: GraduasiData = {
        id: Date.now(),
        no: data.length + 1,
        ...formData,
        usia,
        hari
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
      hari: '',
      status: 'Aktif',
      pilihGraduasi: 'Mandiri',
      tahunGraduasi: new Date().getFullYear().toString(),
      alasanGraduasi: '',
      namaPengurus: '',
      nik: '',
      noKK: '',
      alamat: '',
      rt: '',
      rw: '',
      desaKelurahan: 'MEKARSARI',
      tanggalLahir: '',
      tanggalMeninggal: '',
      suketKematian: '',
      suketLainnya: '',
      kartuKeluarga: '',
      ktp: '',
      beritaAcaraGraduasi: '',
      dokHomeVisit: '',
      tanggalLapSIKNG: '',
      tanggalLinkKabupaten: '',
      namaPengganti: '',
      nikPengganti: '',
      statusDiKeluarga: '',
      dokumenPengganti: '',
      ktpPengganti: '',
      kartuKeluargaPengganti: ''
    });
  };

  const handleEdit = (item: GraduasiData) => {
    setEditingData(item);
    setFormData({
      tanggal: item.tanggal,
      hari: item.hari,
      status: item.status,
      pilihGraduasi: item.pilihGraduasi,
      tahunGraduasi: item.tahunGraduasi,
      alasanGraduasi: item.alasanGraduasi,
      namaPengurus: item.namaPengurus,
      nik: item.nik,
      noKK: item.noKK,
      alamat: item.alamat,
      rt: item.rt,
      rw: item.rw,
      desaKelurahan: item.desaKelurahan,
      tanggalLahir: item.tanggalLahir,
      tanggalMeninggal: item.tanggalMeninggal || '',
      suketKematian: item.suketKematian,
      suketLainnya: item.suketLainnya,
      kartuKeluarga: item.kartuKeluarga,
      ktp: item.ktp,
      beritaAcaraGraduasi: item.beritaAcaraGraduasi,
      dokHomeVisit: item.dokHomeVisit,
      tanggalLapSIKNG: item.tanggalLapSIKNG,
      tanggalLinkKabupaten: item.tanggalLinkKabupaten,
      namaPengganti: item.namaPengganti || '',
      nikPengganti: item.nikPengganti || '',
      statusDiKeluarga: item.statusDiKeluarga || '',
      dokumenPengganti: item.dokumenPengganti || '',
      ktpPengganti: item.ktpPengganti || '',
      kartuKeluargaPengganti: item.kartuKeluargaPengganti || ''
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus data graduasi ini?')) {
      setData(data.filter(item => item.id !== id));
    }
  };

  const handleExport = () => {
    alert('Export ke Excel berhasil! (Demo mode)');
  };

  const getStats = () => {
    const currentYear = new Date().getFullYear().toString();
    const totalGraduasi = data.length;
    const graduasiTahunIni = data.filter(item => item.tahunGraduasi === currentYear).length;
    const graduasiMandiri = data.filter(item => item.pilihGraduasi === 'Mandiri').length;
    const graduasiAlamiah = data.filter(item => item.pilihGraduasi === 'Alamiah').length;
    
    return {
      totalGraduasi,
      graduasiTahunIni,
      graduasiMandiri,
      graduasiAlamiah
    };
  };

  const stats = getStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Graduasi KMP</h1>
          <p className="text-gray-600">Kelola data graduasi KMP dengan verifikasi lengkap</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-4 sm:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Tambah Graduasi</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Cari nama, NIK, atau No. KK..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <select
            value={graduasiFilter}
            onChange={(e) => setGraduasiFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Semua Jenis Graduasi</option>
            {graduasiOptions.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>

          <select
            value={tahunFilter}
            onChange={(e) => setTahunFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Semua Tahun</option>
            {Array.from({length: 5}, (_, i) => new Date().getFullYear() - i).map(year => (
              <option key={year} value={year.toString()}>{year}</option>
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

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <GraduationCap className="text-blue-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Graduasi</h3>
              <p className="text-3xl font-bold text-blue-600 mt-1">{stats.totalGraduasi}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <Calendar className="text-green-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Tahun Ini</h3>
              <p className="text-3xl font-bold text-green-600 mt-1">{stats.graduasiTahunIni}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <GraduationCap className="text-purple-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Graduasi Mandiri</h3>
              <p className="text-3xl font-bold text-purple-600 mt-1">{stats.graduasiMandiri}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <FileText className="text-orange-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Graduasi Alamiah</h3>
              <p className="text-3xl font-bold text-orange-600 mt-1">{stats.graduasiAlamiah}</p>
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Pengurus</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">NIK</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jenis Graduasi</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tahun</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.no}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {new Date(item.tanggal).toLocaleDateString('id-ID')}
                    </div>
                    <div className="text-sm text-gray-500">{item.hari}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{item.namaPengurus}</div>
                    <div className="text-sm text-gray-500">Usia: {item.usia} tahun</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.nik}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      item.pilihGraduasi === 'Mandiri' 
                        ? 'bg-green-100 text-green-800' 
                        : item.pilihGraduasi === 'Alamiah'
                        ? 'bg-orange-100 text-orange-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {item.pilihGraduasi}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.tahunGraduasi}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      item.status === 'Aktif' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {item.status}
                    </span>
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
        title={editingData ? 'Edit Data Graduasi' : 'Tambah Data Graduasi'}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step 1: Data Graduasi */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">1. Data Graduasi</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                label="Tanggal"
                type="date"
                value={formData.tanggal}
                onChange={(e) => setFormData({...formData, tanggal: e.target.value, hari: getDayName(e.target.value)})}
                required
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Hari</label>
                <input
                  type="text"
                  value={formData.hari}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  {statusOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Graduasi</label>
                <select
                  value={formData.pilihGraduasi}
                  onChange={(e) => setFormData({...formData, pilihGraduasi: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  {graduasiOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              <FormInput
                label="Tahun Graduasi"
                type="number"
                value={formData.tahunGraduasi}
                onChange={(e) => setFormData({...formData, tahunGraduasi: e.target.value})}
                required
              />
            </div>
            <div className="mt-4">
              <FormInput
                label="Alasan Graduasi"
                type="textarea"
                value={formData.alasanGraduasi}
                onChange={(e) => setFormData({...formData, alasanGraduasi: e.target.value})}
                rows={3}
                required
                placeholder="Jelaskan alasan graduasi..."
              />
            </div>
          </div>

          {/* Step 2: Data KMP */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">2. Data KMP Graduasi</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                label="Nama Pengurus"
                type="text"
                value={formData.namaPengurus}
                onChange={(e) => setFormData({...formData, namaPengurus: e.target.value})}
                required
              />
              <FormInput
                label="NIK"
                type="text"
                value={formData.nik}
                onChange={(e) => setFormData({...formData, nik: e.target.value})}
                maxLength={16}
                required
              />
              <FormInput
                label="No KK"
                type="text"
                value={formData.noKK}
                onChange={(e) => setFormData({...formData, noKK: e.target.value})}
                maxLength={16}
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
                label="Desa/Kelurahan"
                type="text"
                value={formData.desaKelurahan}
                onChange={(e) => setFormData({...formData, desaKelurahan: e.target.value})}
                required
              />
              <FormInput
                label="Tanggal Lahir"
                type="date"
                value={formData.tanggalLahir}
                onChange={(e) => setFormData({...formData, tanggalLahir: e.target.value})}
                required
              />
              {formData.pilihGraduasi === 'Alamiah' && (
                <FormInput
                  label="Tanggal Meninggal"
                  type="date"
                  value={formData.tanggalMeninggal}
                  onChange={(e) => setFormData({...formData, tanggalMeninggal: e.target.value})}
                />
              )}
            </div>
            <div className="mt-4">
              <FormInput
                label="Alamat"
                type="textarea"
                value={formData.alamat}
                onChange={(e) => setFormData({...formData, alamat: e.target.value})}
                rows={3}
                required
              />
            </div>
          </div>

          {/* Step 3: Upload Berkas */}
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">3. Upload Berkas</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {formData.pilihGraduasi === 'Alamiah' && (
                <FormInput
                  label="Suket Kematian"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => setFormData({...formData, suketKematian: e.target.value})}
                />
              )}
              <FormInput
                label="Suket Lainnya"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setFormData({...formData, suketLainnya: e.target.value})}
              />
              <FormInput
                label="Kartu Keluarga"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setFormData({...formData, kartuKeluarga: e.target.value})}
                required
              />
              <FormInput
                label="KTP"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setFormData({...formData, ktp: e.target.value})}
                required
              />
              <FormInput
                label="Berita Acara Graduasi"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setFormData({...formData, beritaAcaraGraduasi: e.target.value})}
                required
              />
              <FormInput
                label="Dok Home Visit"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setFormData({...formData, dokHomeVisit: e.target.value})}
                required
              />
              <FormInput
                label="Tanggal Lap SIKNG"
                type="date"
                value={formData.tanggalLapSIKNG}
                onChange={(e) => setFormData({...formData, tanggalLapSIKNG: e.target.value})}
                required
              />
              <FormInput
                label="Tanggal Link Kabupaten"
                type="date"
                value={formData.tanggalLinkKabupaten}
                onChange={(e) => setFormData({...formData, tanggalLinkKabupaten: e.target.value})}
                required
              />
            </div>
          </div>

          {/* Step 4: Ganti Pengurus (Optional) */}
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">4. Ganti Pengurus (Opsional)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                label="Nama Pengganti"
                type="text"
                value={formData.namaPengganti}
                onChange={(e) => setFormData({...formData, namaPengganti: e.target.value})}
              />
              <FormInput
                label="Nomor NIK Pengganti"
                type="text"
                value={formData.nikPengganti}
                onChange={(e) => setFormData({...formData, nikPengganti: e.target.value})}
                maxLength={16}
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status di Keluarga</label>
                <select
                  value={formData.statusDiKeluarga}
                  onChange={(e) => setFormData({...formData, statusDiKeluarga: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Pilih Status</option>
                  {statusKeluargaOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              <FormInput
                label="Upload Dokumen Pengganti"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setFormData({...formData, dokumenPengganti: e.target.value})}
              />
              <FormInput
                label="KTP Pengganti"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setFormData({...formData, ktpPengganti: e.target.value})}
              />
              <FormInput
                label="Kartu Keluarga Pengganti"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setFormData({...formData, kartuKeluargaPengganti: e.target.value})}
              />
            </div>
          </div>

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

export default GraduasiKMP;