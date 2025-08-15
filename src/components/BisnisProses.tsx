import React, { useState } from 'react';
import { Plus, Search, Download, Edit, Trash2, Briefcase, Calendar, AlertCircle } from 'lucide-react';
import Modal from './ui/Modal';
import FormInput from './ui/FormInput';

interface BisnisData {
  id: number;
  no: number;
  tanggal: string;
  namaPenugasan: string;
  noSurat: string;
  uploadSuratPenugasan: string;
  direktoratDinas: string;
  tanggalAkhir: string;
  statusAkhir: string;
  uploadBuktiSelesai: string;
  catatan: string;
}

const BisnisProses: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState<BisnisData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dinasFilter, setDinasFilter] = useState('');
  const [data, setData] = useState<BisnisData[]>([
    {
      id: 1,
      no: 1,
      tanggal: '2025-01-10',
      namaPenugasan: 'Verifikasi Data KPM Periode Januari 2025',
      noSurat: 'PKH/001/I/2025',
      uploadSuratPenugasan: 'surat_penugasan_verifikasi.pdf',
      direktoratDinas: 'Dinas Sosial Kabupaten',
      tanggalAkhir: '2025-01-25',
      statusAkhir: 'Selesai',
      uploadBuktiSelesai: 'laporan_verifikasi_selesai.pdf',
      catatan: 'Verifikasi data telah selesai dilakukan untuk 230 KPM'
    },
    {
      id: 2,
      no: 2,
      tanggal: '2025-01-12',
      namaPenugasan: 'Monitoring Pencairan Bantuan PKH Tahap 1',
      noSurat: 'PKH/002/I/2025',
      uploadSuratPenugasan: 'surat_monitoring_pencairan.pdf',
      direktoratDinas: 'Direktorat Jaminan Sosial',
      tanggalAkhir: '2025-01-30',
      statusAkhir: 'Proses',
      uploadBuktiSelesai: '',
      catatan: 'Sedang dalam tahap monitoring pencairan di bank penyalur'
    },
    {
      id: 3,
      no: 3,
      namaPenugasan: 'Sosialisasi Program PKH Kepada Masyarakat',
      noSurat: 'PKH/003/I/2025',
      uploadSuratPenugasan: 'surat_sosialisasi.pdf',
      direktoratDinas: 'KEMENSOS',
      tanggalAkhir: '2025-02-15',
      statusAkhir: 'Dibatalkan',
      uploadBuktiSelesai: '',
      catatan: 'Penugasan dibatalkan karena perubahan kebijakan'
    }
  ]);

  const [formData, setFormData] = useState({
    tanggal: '',
    namaPenugasan: '',
    noSurat: '',
    uploadSuratPenugasan: '',
    direktoratDinas: '',
    tanggalAkhir: '',
    statusAkhir: 'Proses',
    uploadBuktiSelesai: '',
    catatan: ''
  });

  const statusOptions = ['Selesai', 'Proses', 'Dibatalkan'];
  const dinasOptions = [
    'Dinas Sosial Kabupaten',
    'Direktorat Jaminan Sosial',
    'KEMENSOS',
    'Dinas Sosial Provinsi',
    'Lainnya'
  ];

  const filteredData = data.filter(item => {
    const matchesSearch = 
      item.namaPenugasan.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.noSurat.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.direktoratDinas.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || item.statusAkhir === statusFilter;
    const matchesDinas = !dinasFilter || item.direktoratDinas === dinasFilter;
    
    return matchesSearch && matchesStatus && matchesDinas;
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
      const newData: BisnisData = {
        id: Date.now(),
        no: data.length + 1,
        ...formData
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
      namaPenugasan: '',
      noSurat: '',
      uploadSuratPenugasan: '',
      direktoratDinas: '',
      tanggalAkhir: '',
      statusAkhir: 'Proses',
      uploadBuktiSelesai: '',
      catatan: ''
    });
  };

  const handleEdit = (item: BisnisData) => {
    setEditingData(item);
    setFormData({
      tanggal: item.tanggal,
      namaPenugasan: item.namaPenugasan,
      noSurat: item.noSurat,
      uploadSuratPenugasan: item.uploadSuratPenugasan,
      direktoratDinas: item.direktoratDinas,
      tanggalAkhir: item.tanggalAkhir,
      statusAkhir: item.statusAkhir,
      uploadBuktiSelesai: item.uploadBuktiSelesai,
      catatan: item.catatan
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus data penugasan ini?')) {
      setData(data.filter(item => item.id !== id));
    }
  };

  const handleExport = () => {
    alert('Export ke Excel berhasil! (Demo mode)');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Selesai':
        return 'bg-green-100 text-green-800';
      case 'Proses':
        return 'bg-yellow-100 text-yellow-800';
      case 'Dibatalkan':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Selesai':
        return <Calendar className="text-green-500" size={16} />;
      case 'Proses':
        return <Briefcase className="text-yellow-500" size={16} />;
      case 'Dibatalkan':
        return <AlertCircle className="text-red-500" size={16} />;
      default:
        return <Briefcase className="text-gray-500" size={16} />;
    }
  };

  const isDeadlineNear = (tanggalAkhir: string) => {
    const deadline = new Date(tanggalAkhir);
    const today = new Date();
    const diffTime = deadline.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7 && diffDays >= 0;
  };

  const getStats = () => {
    const selesai = data.filter(item => item.statusAkhir === 'Selesai').length;
    const proses = data.filter(item => item.statusAkhir === 'Proses').length;
    const dibatalkan = data.filter(item => item.statusAkhir === 'Dibatalkan').length;
    const deadlineNear = data.filter(item => 
      item.statusAkhir === 'Proses' && isDeadlineNear(item.tanggalAkhir)
    ).length;
    
    return { selesai, proses, dibatalkan, deadlineNear };
  };

  const stats = getStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Informasi Bisnis Proses PKH</h1>
          <p className="text-gray-600">Kelola penugasan dan tracking tugas bisnis proses PKH</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-4 sm:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Tambah Penugasan</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Cari nama penugasan atau no surat..."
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
            {statusOptions.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>

          <select
            value={dinasFilter}
            onChange={(e) => setDinasFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Semua Direktorat/Dinas</option>
            {dinasOptions.map(dinas => (
              <option key={dinas} value={dinas}>{dinas}</option>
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
            <Briefcase className="text-blue-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Penugasan</h3>
              <p className="text-3xl font-bold text-blue-600 mt-1">{data.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <Calendar className="text-green-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Selesai</h3>
              <p className="text-3xl font-bold text-green-600 mt-1">{stats.selesai}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <Briefcase className="text-yellow-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Dalam Proses</h3>
              <p className="text-3xl font-bold text-yellow-600 mt-1">{stats.proses}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <AlertCircle className="text-red-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Deadline Dekat</h3>
              <p className="text-3xl font-bold text-red-600 mt-1">{stats.deadlineNear}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      {stats.deadlineNear > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-center">
            <AlertCircle className="text-yellow-600 mr-3" size={20} />
            <div>
              <h4 className="text-sm font-medium text-yellow-800">Peringatan Deadline</h4>
              <p className="text-sm text-yellow-700">
                Ada {stats.deadlineNear} penugasan yang deadline-nya kurang dari 7 hari lagi.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Penugasan</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No Surat</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Direktorat/Dinas</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deadline</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.no}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(item.tanggal).toLocaleDateString('id-ID')}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900 max-w-xs truncate" title={item.namaPenugasan}>
                      {item.namaPenugasan}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.noSurat}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{item.direktoratDinas}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {new Date(item.tanggalAkhir).toLocaleDateString('id-ID')}
                    </div>
                    {item.statusAkhir === 'Proses' && isDeadlineNear(item.tanggalAkhir) && (
                      <div className="flex items-center text-xs text-red-600 mt-1">
                        <AlertCircle size={12} className="mr-1" />
                        Deadline dekat
                      </div>
                    )}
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
        title={editingData ? 'Edit Penugasan' : 'Tambah Penugasan'}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step 1: Upload Surat */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">Upload Surat Penugasan</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                label="Tanggal"
                type="date"
                value={formData.tanggal}
                onChange={(e) => setFormData({...formData, tanggal: e.target.value})}
                required
              />
              <FormInput
                label="No Surat"
                type="text"
                value={formData.noSurat}
                onChange={(e) => setFormData({...formData, noSurat: e.target.value})}
                required
                placeholder="Contoh: PKH/001/I/2025"
              />
              <FormInput
                label="Upload Surat Penugasan"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setFormData({...formData, uploadSuratPenugasan: e.target.value})}
                required
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Direktorat / Dinas</label>
                <select
                  value={formData.direktoratDinas}
                  onChange={(e) => setFormData({...formData, direktoratDinas: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Pilih Direktorat/Dinas</option>
                  {dinasOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Step 2: Data Penugasan */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">Data Penugasan</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                label="Tanggal Akhir"
                type="date"
                value={formData.tanggalAkhir}
                onChange={(e) => setFormData({...formData, tanggalAkhir: e.target.value})}
                required
              />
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
            </div>
            <div className="mt-4">
              <FormInput
                label="Nama Penugasan"
                type="textarea"
                value={formData.namaPenugasan}
                onChange={(e) => setFormData({...formData, namaPenugasan: e.target.value})}
                rows={3}
                required
                placeholder="Jelaskan nama/judul penugasan secara detail..."
              />
            </div>
          </div>

          {/* Step 3: Status Akhir */}
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">Status Akhir & Dokumentasi</h4>
            <div className="grid grid-cols-1 gap-4">
              {formData.statusAkhir === 'Selesai' && (
                <FormInput
                  label="Upload Bukti Selesai / Sudah Kirim"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => setFormData({...formData, uploadBuktiSelesai: e.target.value})}
                  required
                />
              )}
              <FormInput
                label="Catatan"
                type="textarea"
                value={formData.catatan}
                onChange={(e) => setFormData({...formData, catatan: e.target.value})}
                rows={4}
                placeholder="Catatan tambahan tentang penugasan atau progress..."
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

export default BisnisProses;