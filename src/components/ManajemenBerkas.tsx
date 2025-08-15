import React, { useState } from 'react';
import { Plus, Search, Download, Edit, Trash2, FileText, Send, Inbox, Eye } from 'lucide-react';
import Modal from './ui/Modal';
import FormInput from './ui/FormInput';

interface SuratMasukData {
  id: number;
  no: number;
  tanggalSurat: string;
  noSurat: string;
  pengirim: string;
  perihal: string;
  uploadSuratMasuk: string;
  statusDisposisi: string;
  catatan: string;
}

interface SuratKeluarData {
  id: number;
  no: number;
  tanggalSurat: string;
  noSurat: string;
  penerima: string;
  perihal: string;
  uploadSuratKeluar: string;
  statusPengiriman: string;
  catatan: string;
}

const ManajemenBerkas: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'masuk' | 'keluar'>('masuk');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState<SuratMasukData | SuratKeluarData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const [suratMasukData, setSuratMasukData] = useState<SuratMasukData[]>([
    {
      id: 1,
      no: 1,
      tanggalSurat: '2025-01-10',
      noSurat: 'SM/001/I/2025',
      pengirim: 'Dinas Sosial Kabupaten Bandung',
      perihal: 'Pemberitahuan Jadwal Verifikasi Data KPM',
      uploadSuratMasuk: 'surat_verifikasi_data.pdf',
      statusDisposisi: 'Sudah Disposisi',
      catatan: 'Telah didisposisikan kepada koordinator lapangan'
    },
    {
      id: 2,
      no: 2,
      tanggalSurat: '2025-01-12',
      noSurat: 'SM/002/I/2025',
      pengirim: 'Kementerian Sosial RI',
      perihal: 'Panduan Teknis Pelaksanaan P2K2 Tahun 2025',
      uploadSuratMasuk: 'panduan_p2k2_2025.pdf',
      statusDisposisi: 'Belum Disposisi',
      catatan: 'Menunggu review dari atasan'
    }
  ]);

  const [suratKeluarData, setSuratKeluarData] = useState<SuratKeluarData[]>([
    {
      id: 1,
      no: 1,
      tanggalSurat: '2025-01-15',
      noSurat: 'SK/001/I/2025',
      penerima: 'Dinas Sosial Kabupaten Bandung',
      perihal: 'Laporan Hasil Verifikasi Data KPM Periode Januari 2025',
      uploadSuratKeluar: 'laporan_verifikasi_jan2025.pdf',
      statusPengiriman: 'Terkirim',
      catatan: 'Laporan telah diterima dan disetujui'
    },
    {
      id: 2,
      no: 2,
      tanggalSurat: '2025-01-18',
      noSurat: 'SK/002/I/2025',
      penerima: 'Bank BRI Cabang Pasirjambu',
      perihal: 'Permohonan Koordinasi Pencairan Bantuan PKH',
      uploadSuratKeluar: 'surat_koordinasi_bank.pdf',
      statusPengiriman: 'Proses',
      catatan: 'Sedang dalam proses pengiriman'
    }
  ]);

  const [formData, setFormData] = useState({
    tanggalSurat: '',
    noSurat: '',
    pengirim: '',
    penerima: '',
    perihal: '',
    uploadSurat: '',
    statusDisposisi: 'Belum Disposisi',
    statusPengiriman: 'Proses',
    catatan: ''
  });

  const statusDisposisiOptions = ['Sudah Disposisi', 'Belum Disposisi'];
  const statusPengirimanOptions = ['Terkirim', 'Proses', 'Batal'];

  const getCurrentData = () => {
    return activeTab === 'masuk' ? suratMasukData : suratKeluarData;
  };

  const filteredData = getCurrentData().filter(item => {
    const matchesSearch = 
      item.noSurat.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.perihal.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (activeTab === 'masuk' 
        ? (item as SuratMasukData).pengirim.toLowerCase().includes(searchTerm.toLowerCase())
        : (item as SuratKeluarData).penerima.toLowerCase().includes(searchTerm.toLowerCase())
      );
    
    const matchesStatus = !statusFilter || 
      (activeTab === 'masuk' 
        ? (item as SuratMasukData).statusDisposisi === statusFilter
        : (item as SuratKeluarData).statusPengiriman === statusFilter
      );
    
    return matchesSearch && matchesStatus;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingData) {
      if (activeTab === 'masuk') {
        setSuratMasukData(suratMasukData.map(item => 
          item.id === editingData.id 
            ? { 
                ...item,
                tanggalSurat: formData.tanggalSurat,
                noSurat: formData.noSurat,
                pengirim: formData.pengirim,
                perihal: formData.perihal,
                uploadSuratMasuk: formData.uploadSurat,
                statusDisposisi: formData.statusDisposisi,
                catatan: formData.catatan
              }
            : item
        ));
      } else {
        setSuratKeluarData(suratKeluarData.map(item => 
          item.id === editingData.id 
            ? { 
                ...item,
                tanggalSurat: formData.tanggalSurat,
                noSurat: formData.noSurat,
                penerima: formData.penerima,
                perihal: formData.perihal,
                uploadSuratKeluar: formData.uploadSurat,
                statusPengiriman: formData.statusPengiriman,
                catatan: formData.catatan
              }
            : item
        ));
      }
    } else {
      if (activeTab === 'masuk') {
        const newData: SuratMasukData = {
          id: Date.now(),
          no: suratMasukData.length + 1,
          tanggalSurat: formData.tanggalSurat,
          noSurat: formData.noSurat,
          pengirim: formData.pengirim,
          perihal: formData.perihal,
          uploadSuratMasuk: formData.uploadSurat,
          statusDisposisi: formData.statusDisposisi,
          catatan: formData.catatan
        };
        setSuratMasukData([...suratMasukData, newData]);
      } else {
        const newData: SuratKeluarData = {
          id: Date.now(),
          no: suratKeluarData.length + 1,
          tanggalSurat: formData.tanggalSurat,
          noSurat: formData.noSurat,
          penerima: formData.penerima,
          perihal: formData.perihal,
          uploadSuratKeluar: formData.uploadSurat,
          statusPengiriman: formData.statusPengiriman,
          catatan: formData.catatan
        };
        setSuratKeluarData([...suratKeluarData, newData]);
      }
    }
    
    setIsModalOpen(false);
    setEditingData(null);
    resetFormData();
  };

  const resetFormData = () => {
    setFormData({
      tanggalSurat: '',
      noSurat: '',
      pengirim: '',
      penerima: '',
      perihal: '',
      uploadSurat: '',
      statusDisposisi: 'Belum Disposisi',
      statusPengiriman: 'Proses',
      catatan: ''
    });
  };

  const handleEdit = (item: SuratMasukData | SuratKeluarData) => {
    setEditingData(item);
    if (activeTab === 'masuk') {
      const masukItem = item as SuratMasukData;
      setFormData({
        tanggalSurat: masukItem.tanggalSurat,
        noSurat: masukItem.noSurat,
        pengirim: masukItem.pengirim,
        penerima: '',
        perihal: masukItem.perihal,
        uploadSurat: masukItem.uploadSuratMasuk,
        statusDisposisi: masukItem.statusDisposisi,
        statusPengiriman: 'Proses',
        catatan: masukItem.catatan
      });
    } else {
      const keluarItem = item as SuratKeluarData;
      setFormData({
        tanggalSurat: keluarItem.tanggalSurat,
        noSurat: keluarItem.noSurat,
        pengirim: '',
        penerima: keluarItem.penerima,
        perihal: keluarItem.perihal,
        uploadSurat: keluarItem.uploadSuratKeluar,
        statusDisposisi: 'Belum Disposisi',
        statusPengiriman: keluarItem.statusPengiriman,
        catatan: keluarItem.catatan
      });
    }
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus surat ini?')) {
      if (activeTab === 'masuk') {
        setSuratMasukData(suratMasukData.filter(item => item.id !== id));
      } else {
        setSuratKeluarData(suratKeluarData.filter(item => item.id !== id));
      }
    }
  };

  const handleExport = () => {
    alert('Export ke Excel berhasil! (Demo mode)');
  };

  const getStatusColor = (status: string, type: 'disposisi' | 'pengiriman') => {
    if (type === 'disposisi') {
      return status === 'Sudah Disposisi' 
        ? 'bg-green-100 text-green-800' 
        : 'bg-yellow-100 text-yellow-800';
    } else {
      switch (status) {
        case 'Terkirim':
          return 'bg-green-100 text-green-800';
        case 'Proses':
          return 'bg-yellow-100 text-yellow-800';
        case 'Batal':
          return 'bg-red-100 text-red-800';
        default:
          return 'bg-gray-100 text-gray-800';
      }
    }
  };

  const getStats = () => {
    const masukStats = {
      total: suratMasukData.length,
      sudahDisposisi: suratMasukData.filter(item => item.statusDisposisi === 'Sudah Disposisi').length,
      belumDisposisi: suratMasukData.filter(item => item.statusDisposisi === 'Belum Disposisi').length
    };

    const keluarStats = {
      total: suratKeluarData.length,
      terkirim: suratKeluarData.filter(item => item.statusPengiriman === 'Terkirim').length,
      proses: suratKeluarData.filter(item => item.statusPengiriman === 'Proses').length
    };

    return { masukStats, keluarStats };
  };

  const stats = getStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manajemen Berkas</h1>
          <p className="text-gray-600">Kelola surat masuk dan surat keluar dengan sistem tracking</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-4 sm:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Tambah Surat {activeTab === 'masuk' ? 'Masuk' : 'Keluar'}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('masuk')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'masuk'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Inbox size={20} />
                <span>Surat Masuk</span>
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {stats.masukStats.total}
                </span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('keluar')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'keluar'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Send size={20} />
                <span>Surat Keluar</span>
                <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {stats.keluarStats.total}
                </span>
              </div>
            </button>
          </nav>
        </div>

        {/* Filters */}
        <div className="p-6 border-b border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder={`Cari no surat, perihal, atau ${activeTab === 'masuk' ? 'pengirim' : 'penerima'}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Semua Status</option>
              {activeTab === 'masuk' 
                ? statusDisposisiOptions.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))
                : statusPengirimanOptions.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))
              }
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
        <div className="p-6 border-b border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activeTab === 'masuk' ? (
              <>
                <div className="flex items-center">
                  <FileText className="text-blue-500 mr-3" size={24} />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Total Surat Masuk</h3>
                    <p className="text-3xl font-bold text-blue-600 mt-1">{stats.masukStats.total}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <FileText className="text-green-500 mr-3" size={24} />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Sudah Disposisi</h3>
                    <p className="text-3xl font-bold text-green-600 mt-1">{stats.masukStats.sudahDisposisi}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <FileText className="text-yellow-500 mr-3" size={24} />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Belum Disposisi</h3>
                    <p className="text-3xl font-bold text-yellow-600 mt-1">{stats.masukStats.belumDisposisi}</p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center">
                  <Send className="text-blue-500 mr-3" size={24} />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Total Surat Keluar</h3>
                    <p className="text-3xl font-bold text-blue-600 mt-1">{stats.keluarStats.total}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Send className="text-green-500 mr-3" size={24} />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Terkirim</h3>
                    <p className="text-3xl font-bold text-green-600 mt-1">{stats.keluarStats.terkirim}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Send className="text-yellow-500 mr-3" size={24} />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Dalam Proses</h3>
                    <p className="text-3xl font-bold text-yellow-600 mt-1">{stats.keluarStats.proses}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No Surat</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {activeTab === 'masuk' ? 'Pengirim' : 'Penerima'}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Perihal</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dokumen</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.no}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(item.tanggalSurat).toLocaleDateString('id-ID')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {item.noSurat}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {activeTab === 'masuk' 
                      ? (item as SuratMasukData).pengirim 
                      : (item as SuratKeluarData).penerima
                    }
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-xs truncate" title={item.perihal}>
                      {item.perihal}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      activeTab === 'masuk'
                        ? getStatusColor((item as SuratMasukData).statusDisposisi, 'disposisi')
                        : getStatusColor((item as SuratKeluarData).statusPengiriman, 'pengiriman')
                    }`}>
                      {activeTab === 'masuk' 
                        ? (item as SuratMasukData).statusDisposisi 
                        : (item as SuratKeluarData).statusPengiriman
                      }
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button className="text-blue-600 hover:text-blue-900 flex items-center space-x-1">
                      <Eye size={16} />
                      <span className="text-sm">
                        {activeTab === 'masuk' 
                          ? (item as SuratMasukData).uploadSuratMasuk 
                          : (item as SuratKeluarData).uploadSuratKeluar
                        }
                      </span>
                    </button>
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

      {/* Notifications */}
      {activeTab === 'masuk' && stats.masukStats.belumDisposisi > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-center">
            <FileText className="text-yellow-600 mr-3" size={20} />
            <div>
              <h4 className="text-sm font-medium text-yellow-800">Perhatian</h4>
              <p className="text-sm text-yellow-700">
                Ada {stats.masukStats.belumDisposisi} surat masuk yang belum didisposisi.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingData(null);
          resetFormData();
        }}
        title={editingData 
          ? `Edit Surat ${activeTab === 'masuk' ? 'Masuk' : 'Keluar'}` 
          : `Tambah Surat ${activeTab === 'masuk' ? 'Masuk' : 'Keluar'}`
        }
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Data Surat */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">
              Data Surat {activeTab === 'masuk' ? 'Masuk' : 'Keluar'}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                label="Tanggal Surat"
                type="date"
                value={formData.tanggalSurat}
                onChange={(e) => setFormData({...formData, tanggalSurat: e.target.value})}
                required
              />
              <FormInput
                label="No Surat"
                type="text"
                value={formData.noSurat}
                onChange={(e) => setFormData({...formData, noSurat: e.target.value})}
                required
                placeholder="Contoh: SM/001/I/2025"
              />
              <FormInput
                label={activeTab === 'masuk' ? 'Pengirim' : 'Penerima'}
                type="text"
                value={activeTab === 'masuk' ? formData.pengirim : formData.penerima}
                onChange={(e) => setFormData({
                  ...formData, 
                  [activeTab === 'masuk' ? 'pengirim' : 'penerima']: e.target.value
                })}
                required
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status {activeTab === 'masuk' ? 'Disposisi' : 'Pengiriman'}
                </label>
                <select
                  value={activeTab === 'masuk' ? formData.statusDisposisi : formData.statusPengiriman}
                  onChange={(e) => setFormData({
                    ...formData, 
                    [activeTab === 'masuk' ? 'statusDisposisi' : 'statusPengiriman']: e.target.value
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  {(activeTab === 'masuk' ? statusDisposisiOptions : statusPengirimanOptions).map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-4">
              <FormInput
                label="Perihal"
                type="textarea"
                value={formData.perihal}
                onChange={(e) => setFormData({...formData, perihal: e.target.value})}
                rows={3}
                required
                placeholder="Jelaskan perihal surat..."
              />
            </div>
          </div>

          {/* Upload & Catatan */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">Upload & Catatan</h4>
            <div className="grid grid-cols-1 gap-4">
              <FormInput
                label={`Upload Surat ${activeTab === 'masuk' ? 'Masuk' : 'Keluar'}`}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setFormData({...formData, uploadSurat: e.target.value})}
                required
              />
              <FormInput
                label="Catatan"
                type="textarea"
                value={formData.catatan}
                onChange={(e) => setFormData({...formData, catatan: e.target.value})}
                rows={4}
                placeholder="Catatan tambahan..."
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

export default ManajemenBerkas;