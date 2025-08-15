import React, { useState } from 'react';
import { Plus, Search, Download, Edit, Trash2, Banknote, Eye, CreditCard } from 'lucide-react';
import Modal from './ui/Modal';
import FormInput from './ui/FormInput';

interface PencairanData {
  id: number;
  no: number;
  namaPeserta: string;
  nik: string;
  nomorKK: string;
  noRekening: string;
  noKKS: string;
  bankPtPos: string;
  pilihBantuanSosial: string;
  tahunPeriode: string;
  statusPencairan: string;
  keterangan: string;
  nominalYangDiterima: number;
  yangMengambilBantuan: string;
  siapYangMencairkan: string;
  alasan: string;
  lokasiPengambilan: string;
  penyalur: string;
  biayaAdministrasi: number;
  catatan: string;
  fotoKMPStrukKKS: string;
  fotoStrukPengambilan: string;
  fotoKKSKMP: string;
  videoPencairan: string;
}

const PencairanBansos: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState<PencairanData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [periodeFilter, setPeriodeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [data, setData] = useState<PencairanData[]>([
    {
      id: 1,
      no: 1,
      namaPeserta: 'ACAH CHARIAH',
      nik: '3204385609540002',
      nomorKK: '3204382201210004',
      noRekening: '1234567890',
      noKKS: '6032040001234567',
      bankPtPos: 'Bank BRI',
      pilihBantuanSosial: 'PKH',
      tahunPeriode: '2024-4',
      statusPencairan: 'Sudah Cair',
      keterangan: 'Pencairan normal',
      nominalYangDiterima: 750000,
      yangMengambilBantuan: 'ACAH CHARIAH',
      siapYangMencairkan: 'Diri sendiri sebagai penerima',
      alasan: 'Pencairan rutin',
      lokasiPengambilan: 'Bank BRI Cabang Pasirjambu',
      penyalur: 'HIMBARA',
      biayaAdministrasi: 2500,
      catatan: 'Pencairan berhasil',
      fotoKMPStrukKKS: 'foto_kmp_acah.jpg',
      fotoStrukPengambilan: 'struk_acah.jpg',
      fotoKKSKMP: 'kks_acah.jpg',
      videoPencairan: 'video_acah.mp4'
    },
    {
      id: 2,
      no: 2,
      namaPeserta: 'ALIS MARLINA',
      nik: '3204386811820003',
      nomorKK: '3204380705150002',
      noRekening: '0987654321',
      noKKS: '6032040007654321',
      bankPtPos: 'Bank BNI',
      pilihBantuanSosial: 'BPNT/Sembako',
      tahunPeriode: '2024-4',
      statusPencairan: 'Belum Cair',
      keterangan: 'Menunggu proses',
      nominalYangDiterima: 0,
      yangMengambilBantuan: '',
      siapYangMencairkan: '',
      alasan: 'Belum waktunya',
      lokasiPengambilan: '',
      penyalur: 'HIMBARA',
      biayaAdministrasi: 0,
      catatan: 'Sedang dalam proses',
      fotoKMPStrukKKS: '',
      fotoStrukPengambilan: '',
      fotoKKSKMP: '',
      videoPencairan: ''
    }
  ]);

  const [formData, setFormData] = useState({
    namaPeserta: '',
    nik: '',
    nomorKK: '',
    noRekening: '',
    noKKS: '',
    bankPtPos: 'Bank BRI',
    pilihBantuanSosial: 'PKH',
    tahunPeriode: '2024-4',
    statusPencairan: 'Belum Cair',
    keterangan: '',
    nominalYangDiterima: 0,
    yangMengambilBantuan: '',
    siapYangMencairkan: '',
    alasan: '',
    lokasiPengambilan: '',
    penyalur: '',
    biayaAdministrasi: 0,
    catatan: '',
    fotoKMPStrukKKS: '',
    fotoStrukPengambilan: '',
    fotoKKSKMP: '',
    videoPencairan: ''
  });

  const bankOptions = ['Bank BRI', 'Bank BNI', 'Bank Mandiri', 'PT Pos'];
  const bantuanSosialOptions = ['PKH', 'BPNT/Sembako', 'Bantuan Tunai', 'Bantuan Lainnya'];
  const periodeOptions = ['2024-1', '2024-2', '2024-3', '2024-4', '2025-1', '2025-2', '2025-3', '2025-4'];
  const statusOptions = ['Sudah Cair', 'Belum Cair'];

  const filteredData = data.filter(item => {
    const matchesSearch = 
      item.namaPeserta.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.nik.includes(searchTerm) ||
      item.nomorKK.includes(searchTerm);
    const matchesPeriode = !periodeFilter || item.tahunPeriode === periodeFilter;
    const matchesStatus = !statusFilter || item.statusPencairan === statusFilter;
    
    return matchesSearch && matchesPeriode && matchesStatus;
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
      const newData: PencairanData = {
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
      namaPeserta: '',
      nik: '',
      nomorKK: '',
      noRekening: '',
      noKKS: '',
      bankPtPos: 'Bank BRI',
      pilihBantuanSosial: 'PKH',
      tahunPeriode: '2024-4',
      statusPencairan: 'Belum Cair',
      keterangan: '',
      nominalYangDiterima: 0,
      yangMengambilBantuan: '',
      siapYangMencairkan: '',
      alasan: '',
      lokasiPengambilan: '',
      penyalur: '',
      biayaAdministrasi: 0,
      catatan: '',
      fotoKMPStrukKKS: '',
      fotoStrukPengambilan: '',
      fotoKKSKMP: '',
      videoPencairan: ''
    });
  };

  const handleEdit = (item: PencairanData) => {
    setEditingData(item);
    setFormData({
      namaPeserta: item.namaPeserta,
      nik: item.nik,
      nomorKK: item.nomorKK,
      noRekening: item.noRekening,
      noKKS: item.noKKS,
      bankPtPos: item.bankPtPos,
      pilihBantuanSosial: item.pilihBantuanSosial,
      tahunPeriode: item.tahunPeriode,
      statusPencairan: item.statusPencairan,
      keterangan: item.keterangan,
      nominalYangDiterima: item.nominalYangDiterima,
      yangMengambilBantuan: item.yangMengambilBantuan,
      siapYangMencairkan: item.siapYangMencairkan,
      alasan: item.alasan,
      lokasiPengambilan: item.lokasiPengambilan,
      penyalur: item.penyalur,
      biayaAdministrasi: item.biayaAdministrasi,
      catatan: item.catatan,
      fotoKMPStrukKKS: item.fotoKMPStrukKKS,
      fotoStrukPengambilan: item.fotoStrukPengambilan,
      fotoKKSKMP: item.fotoKKSKMP,
      videoPencairan: item.videoPencairan
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
      setData(data.filter(item => item.id !== id));
    }
  };

  const handleExport = () => {
    alert('Export ke Excel berhasil! (Demo mode)');
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getTotalStats = () => {
    const sudahCair = data.filter(item => item.statusPencairan === 'Sudah Cair');
    const belumCair = data.filter(item => item.statusPencairan === 'Belum Cair');
    const totalNominal = sudahCair.reduce((sum, item) => sum + item.nominalYangDiterima, 0);
    
    return {
      sudahCair: sudahCair.length,
      belumCair: belumCair.length,
      totalNominal
    };
  };

  const stats = getTotalStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pencairan Bansos</h1>
          <p className="text-gray-600">Kelola data pencairan bantuan sosial dengan rekap lengkap</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-4 sm:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Tambah Data Pencairan</span>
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
            value={periodeFilter}
            onChange={(e) => setPeriodeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Semua Periode</option>
            {periodeOptions.map(periode => (
              <option key={periode} value={periode}>{periode}</option>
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

      {/* Summary Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <Banknote className="text-green-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Sudah Cair</h3>
              <p className="text-3xl font-bold text-green-600 mt-1">{stats.sudahCair}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <CreditCard className="text-yellow-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Belum Cair</h3>
              <p className="text-3xl font-bold text-yellow-600 mt-1">{stats.belumCair}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <Banknote className="text-blue-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Penerima</h3>
              <p className="text-3xl font-bold text-blue-600 mt-1">{data.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <Banknote className="text-purple-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Dicairkan</h3>
              <p className="text-xl font-bold text-purple-600 mt-1">{formatCurrency(stats.totalNominal)}</p>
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Peserta</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">NIK</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bank/PT Pos</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bantuan</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Periode</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nominal</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.no}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{item.namaPeserta}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.nik}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{item.bankPtPos}</div>
                    <div className="text-sm text-gray-500">No. Rek: {item.noRekening}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                      {item.pilihBantuanSosial}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.tahunPeriode}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      item.statusPencairan === 'Sudah Cair' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {item.statusPencairan}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {item.nominalYangDiterima > 0 ? formatCurrency(item.nominalYangDiterima) : '-'}
                    </div>
                    {item.biayaAdministrasi > 0 && (
                      <div className="text-xs text-gray-500">
                        Admin: {formatCurrency(item.biayaAdministrasi)}
                      </div>
                    )}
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
        title={editingData ? 'Edit Data Pencairan' : 'Tambah Data Pencairan'}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Data Penerima */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">Data Penerima</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                label="Nama Peserta"
                type="text"
                value={formData.namaPeserta}
                onChange={(e) => setFormData({...formData, namaPeserta: e.target.value})}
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
                label="Nomor KK"
                type="text"
                value={formData.nomorKK}
                onChange={(e) => setFormData({...formData, nomorKK: e.target.value})}
                maxLength={16}
                required
              />
              <FormInput
                label="No Rekening"
                type="text"
                value={formData.noRekening}
                onChange={(e) => setFormData({...formData, noRekening: e.target.value})}
                required
              />
              <FormInput
                label="No KKS"
                type="text"
                value={formData.noKKS}
                onChange={(e) => setFormData({...formData, noKKS: e.target.value})}
                required
              />
            </div>
          </div>

          {/* Data Pencairan */}
          <div>
            <h4 className="text-md font-medium text-gray-900 mb-4">Data Pencairan</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bank/PT Pos</label>
                <select
                  value={formData.bankPtPos}
                  onChange={(e) => setFormData({...formData, bankPtPos: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  {bankOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Bantuan Sosial</label>
                <select
                  value={formData.pilihBantuanSosial}
                  onChange={(e) => setFormData({...formData, pilihBantuanSosial: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  {bantuanSosialOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tahun - Periode</label>
                <select
                  value={formData.tahunPeriode}
                  onChange={(e) => setFormData({...formData, tahunPeriode: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  {periodeOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status Pencairan</label>
                <select
                  value={formData.statusPencairan}
                  onChange={(e) => setFormData({...formData, statusPencairan: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  {statusOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <FormInput
                label="Nominal Yang Diterima (Rp)"
                type="number"
                value={formData.nominalYangDiterima.toString()}
                onChange={(e) => setFormData({...formData, nominalYangDiterima: parseInt(e.target.value) || 0})}
              />

              <FormInput
                label="Biaya Administrasi (Rp)"
                type="number"
                value={formData.biayaAdministrasi.toString()}
                onChange={(e) => setFormData({...formData, biayaAdministrasi: parseInt(e.target.value) || 0})}
              />

              <FormInput
                label="Yang Mengambil Bantuan"
                type="text"
                value={formData.yangMengambilBantuan}
                onChange={(e) => setFormData({...formData, yangMengambilBantuan: e.target.value})}
              />

              <FormInput
                label="Penyalur"
                type="text"
                value={formData.penyalur}
                onChange={(e) => setFormData({...formData, penyalur: e.target.value})}
              />
            </div>
          </div>

          {/* Detail Pencairan */}
          <div className="grid grid-cols-1 gap-4">
            <FormInput
              label="Keterangan"
              type="textarea"
              value={formData.keterangan}
              onChange={(e) => setFormData({...formData, keterangan: e.target.value})}
              rows={3}
            />

            <FormInput
              label="Isi Siapa Yang Mencairkan dan Sebagai Apa"
              type="textarea"
              value={formData.siapYangMencairkan}
              onChange={(e) => setFormData({...formData, siapYangMencairkan: e.target.value})}
              rows={2}
            />

            <FormInput
              label="Alasan"
              type="textarea"
              value={formData.alasan}
              onChange={(e) => setFormData({...formData, alasan: e.target.value})}
              rows={2}
            />

            <FormInput
              label="Lokasi Pengambilan"
              type="text"
              value={formData.lokasiPengambilan}
              onChange={(e) => setFormData({...formData, lokasiPengambilan: e.target.value})}
            />

            <FormInput
              label="Catatan"
              type="textarea"
              value={formData.catatan}
              onChange={(e) => setFormData({...formData, catatan: e.target.value})}
              rows={3}
            />
          </div>

          {/* Upload Dokumen */}
          <div>
            <h4 className="text-md font-medium text-gray-900 mb-4">Upload Dokumen</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                label="Foto KMP Memegang Uang, Struk, dan KKS"
                type="file"
                accept="image/*"
                onChange={(e) => setFormData({...formData, fotoKMPStrukKKS: e.target.value})}
                required
              />

              <FormInput
                label="Foto Struk Pengambilan"
                type="file"
                accept="image/*"
                onChange={(e) => setFormData({...formData, fotoStrukPengambilan: e.target.value})}
                required
              />

              <FormInput
                label="Foto KKS KMP"
                type="file"
                accept="image/*"
                onChange={(e) => setFormData({...formData, fotoKKSKMP: e.target.value})}
                required
              />

              <FormInput
                label="Video Pendek Proses Pencairan"
                type="file"
                accept="video/*"
                onChange={(e) => setFormData({...formData, videoPencairan: e.target.value})}
                required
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

export default PencairanBansos;