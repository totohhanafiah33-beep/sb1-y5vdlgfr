import React, { useState } from 'react';
import { Plus, Search, Download, Edit, Trash2, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import Modal from './ui/Modal';
import FormInput from './ui/FormInput';

interface LogBoxData {
  id: number;
  no: number;
  tanggalKejadian: string;
  namaPeserta: string;
  nikNomorKK: string;
  deskripsiPermasalahan: string;
  kategori: string;
  langkah1: string;
  langkah2: string;
  langkah3: string;
  langkah4: string;
  langkah5: string;
  statusAkhir: string;
  catatan: string;
  dokumentasi: string[];
  templateForm: string;
}

const LogBoxPermasalahan: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState<LogBoxData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [kategoriFilter, setKategoriFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [data, setData] = useState<LogBoxData[]>([
    {
      id: 1,
      no: 1,
      tanggalKejadian: '2025-01-10',
      namaPeserta: 'ACAH CHARIAH',
      nikNomorKK: '3204385609540002 / 3204382201210004',
      deskripsiPermasalahan: 'Bantuan PKH belum cair sesuai jadwal yang ditentukan',
      kategori: 'Bantuan Sosial',
      langkah1: 'Melakukan verifikasi data penerima di sistem',
      langkah2: 'Mengecek status pencairan di database',
      langkah3: 'Menghubungi pihak bank penyalur',
      langkah4: 'Melakukan koordinasi dengan dinas sosial kabupaten',
      langkah5: 'Memberikan konfirmasi kepada KMP',
      statusAkhir: 'Selesai',
      catatan: 'Masalah telah teratasi, bantuan berhasil dicairkan',
      dokumentasi: ['foto_bukti_transfer.jpg', 'surat_konfirmasi.pdf'],
      templateForm: 'form_penyelesaian_bantuan.pdf'
    },
    {
      id: 2,
      no: 2,
      tanggalKejadian: '2025-01-12',
      namaPeserta: 'ALIS MARLINA',
      nikNomorKK: '3204386811820003 / 3204380705150002',
      deskripsiPermasalahan: 'KKS hilang dan perlu penggantian',
      kategori: 'Dokumen',
      langkah1: 'Menerima laporan kehilangan KKS',
      langkah2: 'Membuat surat keterangan kehilangan',
      langkah3: 'Mengajukan permohonan penggantian KKS ke dinas sosial',
      langkah4: 'Menunggu proses pembuatan KKS baru',
      langkah5: 'Koordinasi jadwal pengambilan KKS',
      statusAkhir: 'Dalam Proses',
      catatan: 'Sedang menunggu KKS baru dari dinas sosial kabupaten',
      dokumentasi: ['surat_kehilangan.pdf'],
      templateForm: 'form_penggantian_kks.pdf'
    }
  ]);

  const [formData, setFormData] = useState({
    tanggalKejadian: '',
    namaPeserta: '',
    nikNomorKK: '',
    deskripsiPermasalahan: '',
    kategori: '',
    langkah1: '',
    langkah2: '',
    langkah3: '',
    langkah4: '',
    langkah5: '',
    statusAkhir: 'Belum Selesai',
    catatan: '',
    dokumentasi: '',
    templateForm: ''
  });

  const kategoriOptions = [
    'Bantuan Sosial',
    'Dokumen',
    'Administrasi',
    'Keuangan',
    'Data KMP',
    'Sistem',
    'Koordinasi',
    'Lainnya'
  ];

  const statusOptions = ['Selesai', 'Belum Selesai', 'Dalam Proses'];

  const filteredData = data.filter(item => {
    const matchesSearch = 
      item.namaPeserta.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.nikNomorKK.includes(searchTerm) ||
      item.deskripsiPermasalahan.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesKategori = !kategoriFilter || item.kategori === kategoriFilter;
    const matchesStatus = !statusFilter || item.statusAkhir === statusFilter;
    
    return matchesSearch && matchesKategori && matchesStatus;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingData) {
      setData(data.map(item => 
        item.id === editingData.id 
          ? { 
              ...editingData, 
              ...formData,
              dokumentasi: formData.dokumentasi.split(',').filter(doc => doc.trim() !== '')
            }
          : item
      ));
    } else {
      const newData: LogBoxData = {
        id: Date.now(),
        no: data.length + 1,
        ...formData,
        dokumentasi: formData.dokumentasi.split(',').filter(doc => doc.trim() !== '')
      };
      setData([...data, newData]);
    }
    
    setIsModalOpen(false);
    setEditingData(null);
    resetFormData();
  };

  const resetFormData = () => {
    setFormData({
      tanggalKejadian: '',
      namaPeserta: '',
      nikNomorKK: '',
      deskripsiPermasalahan: '',
      kategori: '',
      langkah1: '',
      langkah2: '',
      langkah3: '',
      langkah4: '',
      langkah5: '',
      statusAkhir: 'Belum Selesai',
      catatan: '',
      dokumentasi: '',
      templateForm: ''
    });
  };

  const handleEdit = (item: LogBoxData) => {
    setEditingData(item);
    setFormData({
      tanggalKejadian: item.tanggalKejadian,
      namaPeserta: item.namaPeserta,
      nikNomorKK: item.nikNomorKK,
      deskripsiPermasalahan: item.deskripsiPermasalahan,
      kategori: item.kategori,
      langkah1: item.langkah1,
      langkah2: item.langkah2,
      langkah3: item.langkah3,
      langkah4: item.langkah4,
      langkah5: item.langkah5,
      statusAkhir: item.statusAkhir,
      catatan: item.catatan,
      dokumentasi: item.dokumentasi.join(', '),
      templateForm: item.templateForm
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus log permasalahan ini?')) {
      setData(data.filter(item => item.id !== id));
    }
  };

  const handleExport = () => {
    alert('Export ke Excel berhasil! (Demo mode)');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Selesai':
        return <CheckCircle className="text-green-500" size={16} />;
      case 'Dalam Proses':
        return <Clock className="text-yellow-500" size={16} />;
      default:
        return <AlertTriangle className="text-red-500" size={16} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Selesai':
        return 'bg-green-100 text-green-800';
      case 'Dalam Proses':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-red-100 text-red-800';
    }
  };

  const getStats = () => {
    const selesai = data.filter(item => item.statusAkhir === 'Selesai').length;
    const dalamProses = data.filter(item => item.statusAkhir === 'Dalam Proses').length;
    const belumSelesai = data.filter(item => item.statusAkhir === 'Belum Selesai').length;
    
    return { selesai, dalamProses, belumSelesai };
  };

  const stats = getStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Log Box Permasalahan dan Kasus</h1>
          <p className="text-gray-600">Kelola dan pantau penyelesaian permasalahan KMP dengan prioritas</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-4 sm:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Tambah Log Permasalahan</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Cari nama, NIK, atau deskripsi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <select
            value={kategoriFilter}
            onChange={(e) => setKategoriFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Semua Kategori</option>
            {kategoriOptions.map(kategori => (
              <option key={kategori} value={kategori}>{kategori}</option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Semua Status</option>
            {statusOptions.map(status => (
              <option key={status} value={status}>{status}</option>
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
            <AlertTriangle className="text-blue-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Permasalahan</h3>
              <p className="text-3xl font-bold text-blue-600 mt-1">{data.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <CheckCircle className="text-green-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Selesai</h3>
              <p className="text-3xl font-bold text-green-600 mt-1">{stats.selesai}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <Clock className="text-yellow-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Dalam Proses</h3>
              <p className="text-3xl font-bold text-yellow-600 mt-1">{stats.dalamProses}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <AlertTriangle className="text-red-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Belum Selesai</h3>
              <p className="text-3xl font-bold text-red-600 mt-1">{stats.belumSelesai}</p>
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Peserta</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deskripsi Permasalahan</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kategori</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.no}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(item.tanggalKejadian).toLocaleDateString('id-ID')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{item.namaPeserta}</div>
                    <div className="text-sm text-gray-500">{item.nikNomorKK}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-xs truncate" title={item.deskripsiPermasalahan}>
                      {item.deskripsiPermasalahan}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                      {item.kategori}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getStatusIcon(item.statusAkhir)}
                      <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.statusAkhir)}`}>
                        {item.statusAkhir}
                      </span>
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
        title={editingData ? 'Edit Log Permasalahan' : 'Tambah Log Permasalahan'}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step 1: Data Dasar */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">Data Dasar Permasalahan</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                label="Tanggal Kejadian"
                type="date"
                value={formData.tanggalKejadian}
                onChange={(e) => setFormData({...formData, tanggalKejadian: e.target.value})}
                required
              />
              <FormInput
                label="Nama Peserta / Pihak"
                type="text"
                value={formData.namaPeserta}
                onChange={(e) => setFormData({...formData, namaPeserta: e.target.value})}
                required
              />
              <FormInput
                label="NIK / Nomor KK"
                type="text"
                value={formData.nikNomorKK}
                onChange={(e) => setFormData({...formData, nikNomorKK: e.target.value})}
                placeholder="Contoh: 3204385609540002 / 3204382201210004"
                required
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
                <select
                  value={formData.kategori}
                  onChange={(e) => setFormData({...formData, kategori: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Pilih Kategori</option>
                  {kategoriOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-4">
              <FormInput
                label="Deskripsi Permasalahan"
                type="textarea"
                value={formData.deskripsiPermasalahan}
                onChange={(e) => setFormData({...formData, deskripsiPermasalahan: e.target.value})}
                rows={4}
                required
                placeholder="Jelaskan permasalahan secara detail..."
              />
            </div>
          </div>

          {/* Step 2: Langkah Penyelesaian */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">Langkah-langkah Penyelesaian</h4>
            <div className="space-y-4">
              <FormInput
                label="Langkah 1"
                type="textarea"
                value={formData.langkah1}
                onChange={(e) => setFormData({...formData, langkah1: e.target.value})}
                rows={2}
                placeholder="Langkah pertama yang dilakukan..."
              />
              <FormInput
                label="Langkah 2"
                type="textarea"
                value={formData.langkah2}
                onChange={(e) => setFormData({...formData, langkah2: e.target.value})}
                rows={2}
                placeholder="Langkah kedua yang dilakukan..."
              />
              <FormInput
                label="Langkah 3"
                type="textarea"
                value={formData.langkah3}
                onChange={(e) => setFormData({...formData, langkah3: e.target.value})}
                rows={2}
                placeholder="Langkah ketiga yang dilakukan..."
              />
              <FormInput
                label="Langkah 4"
                type="textarea"
                value={formData.langkah4}
                onChange={(e) => setFormData({...formData, langkah4: e.target.value})}
                rows={2}
                placeholder="Langkah keempat yang dilakukan..."
              />
              <FormInput
                label="Langkah 5"
                type="textarea"
                value={formData.langkah5}
                onChange={(e) => setFormData({...formData, langkah5: e.target.value})}
                rows={2}
                placeholder="Langkah kelima yang dilakukan..."
              />
            </div>
          </div>

          {/* Step 3: Status dan Dokumentasi */}
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">Status dan Dokumentasi</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status Akhir</label>
                <select
                  value={formData.statusAkhir}
                  onChange={(e) => setFormData({...formData, statusAkhir: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  {statusOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              <FormInput
                label="Upload Template Form Log Box"
                type="file"
                accept=".pdf,.docx"
                onChange={(e) => setFormData({...formData, templateForm: e.target.value})}
              />
            </div>
            <div className="mt-4">
              <FormInput
                label="Dokumentasi (maksimal 5 file)"
                type="file"
                accept="image/*"
                onChange={(e) => setFormData({...formData, dokumentasi: e.target.value})}
              />
              <p className="text-sm text-gray-500 mt-1">
                Upload foto dokumentasi (JPG/PNG). Pisahkan dengan koma jika lebih dari satu file.
              </p>
            </div>
            <div className="mt-4">
              <FormInput
                label="Catatan"
                type="textarea"
                value={formData.catatan}
                onChange={(e) => setFormData({...formData, catatan: e.target.value})}
                rows={4}
                placeholder="Catatan tambahan atau hasil akhir penyelesaian..."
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

export default LogBoxPermasalahan;