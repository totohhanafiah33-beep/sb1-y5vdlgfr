import React, { useState } from 'react';
import { Plus, Search, Download, Edit, Trash2, TrendingUp, Users, Briefcase } from 'lucide-react';
import Modal from './ui/Modal';
import FormInput from './ui/FormInput';

interface PemberdayaanData {
  id: number;
  // Section A: IDENTITAS
  namaPeserta: string;
  nik: string;
  jenjangPendidikan: string;
  wilayahRumah: string;
  alamat: string;
  rt: string;
  rw: string;
  noWhatsapp: string;
  jumlahPendapatanKeluarga: number;
  jumlahTanggunganKeluarga: number;
  
  // Section B: IDENTITAS TAMBAHAN
  jenisBansosYangDiterima: string;
  jenisBantuanUsaha: string;
  tulisBantuannya: string;
  memilikiRekeningTabungan: string;
  noWhatsappPendamping: string;
  
  // Section C: INFORMASI USAHA
  memilikiUsaha: string;
  clusterUsaha: string;
  klasifikasiCluster: string;
  produkUsaha: string;
  namaPengelolaUsaha: string;
  kapanMemulaiUsaha: string;
  lamaUsaha: string;
  lokasiUsahaSatuRumah: string;
  wilayahUsaha: string;
  luasTanahUsaha: number;
  luasBangunanUsaha: number;
  dayaListrik: string;
  memilikiKaryawan: string;
  jumlahKaryawan: number;
  kemampuanProdukHarian: number;
  
  // Section D & E
  izinSertifikatUsaha: string;
  tergabungKelompokUsaha: string;
  namaKelompokUsaha: string;
  jumlahAnggotaKelompok: number;
  
  // Section F & G
  jenisAsesmen: string;
  deskripsiUsaha: string;
  tujuanPermohonanBantuan: string;
  faktorPenunjangProduksi: string;
  faktorPenunjangSDM: string;
  faktorPenunjangPemasaran: string;
  faktorKendalaProduksi: string;
  faktorKendalaSDM: string;
  faktorKendalaPemasaran: string;
  
  // Section H & I
  lokasiPemasaran: string;
  metodePemasaran: string;
  kebutuhanPelatihan: string;
  
  // Section J
  jumlahHariKerja: number;
  omzetPerbulan: number;
  biayaPerbulan: number;
  totalPenghasilanBersih: number;
  pendapatanSebelumBantuan: number;
}

const InputPemberdayaan: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setPemberdayaanData] = useState<PemberdayaanData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [usahaFilter, setUsahaFilter] = useState('');
  const [clusterFilter, setClusterFilter] = useState('');
  const [data, setData] = useState<PemberdayaanData[]>([
    {
      id: 1,
      namaPeserta: 'ACAH CHARIAH',
      nik: '3204385609540002',
      jenjangPendidikan: 'SD',
      wilayahRumah: 'KP. LEUWILIANG',
      alamat: 'KP. LEUWILIANG RT 003 RW 001',
      rt: '003',
      rw: '001',
      noWhatsapp: '081234567890',
      jumlahPendapatanKeluarga: 500000,
      jumlahTanggunganKeluarga: 4,
      jenisBansosYangDiterima: 'PKH',
      jenisBantuanUsaha: 'Modal Usaha',
      tulisBantuannya: 'Bantuan modal usaha warung kelontong',
      memilikiRekeningTabungan: 'Ya',
      noWhatsappPendamping: '081987654321',
      memilikiUsaha: 'Ya',
      clusterUsaha: 'Perdagangan',
      klasifikasiCluster: 'Mikro',
      produkUsaha: 'Warung Kelontong',
      namaPengelolaUsaha: 'ACAH CHARIAH',
      kapanMemulaiUsaha: '2020-01-15',
      lamaUsaha: '4 Tahun',
      lokasiUsahaSatuRumah: 'Ya',
      wilayahUsaha: 'KP. LEUWILIANG',
      luasTanahUsaha: 50,
      luasBangunanUsaha: 20,
      dayaListrik: '900 VA',
      memilikiKaryawan: 'Tidak',
      jumlahKaryawan: 0,
      kemampuanProdukHarian: 0,
      izinSertifikatUsaha: 'Tidak Ada',
      tergabungKelompokUsaha: 'Ya',
      namaKelompokUsaha: 'Kelompok Usaha Mekar Sari',
      jumlahAnggotaKelompok: 10,
      jenisAsesmen: 'Mandiri',
      deskripsiUsaha: 'Warung kelontong yang menjual kebutuhan sehari-hari',
      tujuanPermohonanBantuan: 'Menambah modal untuk memperbesar usaha',
      faktorPenunjangProduksi: 'Lokasi strategis di pinggir jalan',
      faktorPenunjangSDM: 'Pengalaman berdagang selama 4 tahun',
      faktorPenunjangPemasaran: 'Pelanggan tetap di sekitar kampung',
      faktorKendalaProduksi: 'Modal terbatas',
      faktorKendalaSDM: 'Belum ada karyawan',
      faktorKendalaPemasaran: 'Belum ada promosi online',
      lokasiPemasaran: 'Sekitar kampung dan tetangga',
      metodePemasaran: 'Offline',
      kebutuhanPelatihan: 'Pelatihan pembukuan dan pemasaran online',
      jumlahHariKerja: 30,
      omzetPerbulan: 3000000,
      biayaPerbulan: 2200000,
      totalPenghasilanBersih: 800000,
      pendapatanSebelumBantuan: 600000
    }
  ]);

  const [formData, setFormData] = useState({
    // Section A
    namaPeserta: '',
    nik: '',
    jenjangPendidikan: 'SD',
    wilayahRumah: '',
    alamat: '',
    rt: '',
    rw: '',
    noWhatsapp: '',
    jumlahPendapatanKeluarga: 0,
    jumlahTanggunganKeluarga: 0,
    
    // Section B
    jenisBansosYangDiterima: 'PKH',
    jenisBantuanUsaha: 'Modal Usaha',
    tulisBantuannya: '',
    memilikiRekeningTabungan: 'Tidak',
    noWhatsappPendamping: '',
    
    // Section C
    memilikiUsaha: 'Tidak',
    clusterUsaha: 'Kuliner',
    klasifikasiCluster: 'Mikro',
    produkUsaha: '',
    namaPengelolaUsaha: '',
    kapanMemulaiUsaha: '',
    lamaUsaha: '',
    lokasiUsahaSatuRumah: 'Ya',
    wilayahUsaha: '',
    luasTanahUsaha: 0,
    luasBangunanUsaha: 0,
    dayaListrik: '450 VA',
    memilikiKaryawan: 'Tidak',
    jumlahKaryawan: 0,
    kemampuanProdukHarian: 0,
    
    // Section D & E
    izinSertifikatUsaha: 'Tidak Ada',
    tergabungKelompokUsaha: 'Tidak',
    namaKelompokUsaha: '',
    jumlahAnggotaKelompok: 0,
    
    // Section F & G
    jenisAsesmen: 'Mandiri',
    deskripsiUsaha: '',
    tujuanPermohonanBantuan: '',
    faktorPenunjangProduksi: '',
    faktorPenunjangSDM: '',
    faktorPenunjangPemasaran: '',
    faktorKendalaProduksi: '',
    faktorKendalaSDM: '',
    faktorKendalaPemasaran: '',
    
    // Section H & I
    lokasiPemasaran: '',
    metodePemasaran: 'Offline',
    kebutuhanPelatihan: '',
    
    // Section J
    jumlahHariKerja: 0,
    omzetPerbulan: 0,
    biayaPerbulan: 0,
    totalPenghasilanBersih: 0,
    pendapatanSebelumBantuan: 0
  });

  const pendidikanOptions = ['Tidak Sekolah', 'SD', 'SMP', 'SMA', 'Diploma', 'S1', 'S2', 'S3'];
  const bansosOptions = ['PKH', 'BPNT/Sembako', 'Bantuan Tunai Lainnya', 'Tidak Ada'];
  const bantuanUsahaOptions = ['Modal Usaha', 'Peralatan', 'Pelatihan', 'Lainnya', 'Tidak Ada'];
  const clusterOptions = ['Kuliner', 'Kerajinan', 'Jasa', 'Perdagangan', 'Pertanian', 'Perikanan', 'Peternakan', 'Lainnya'];
  const klasifikasiOptions = ['Mikro', 'Kecil', 'Menengah'];
  const dayaListrikOptions = ['450 VA', '900 VA', '1300 VA', '2200 VA', '>2200 VA'];
  const izinOptions = ['NIB', 'PIRT', 'Halal', 'Lainnya', 'Tidak Ada'];
  const metodePemasaranOptions = ['Offline', 'Online', 'Keduanya'];
  const asesmenOptions = ['Mandiri', 'Rujukan Pendamping', 'Rujukan Dinas'];

  const filteredData = data.filter(item => {
    const matchesSearch = 
      item.namaPeserta.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.nik.includes(searchTerm) ||
      item.produkUsaha.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesUsaha = !usahaFilter || item.memilikiUsaha === usahaFilter;
    const matchesCluster = !clusterFilter || item.clusterUsaha === clusterFilter;
    
    return matchesSearch && matchesUsaha && matchesCluster;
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
      const newData: PemberdayaanData = {
        id: Date.now(),
        ...formData
      };
      setData([...data, newData]);
    }
    
    setIsModalOpen(false);
    setPemberdayaanData(null);
    resetFormData();
  };

  const resetFormData = () => {
    setFormData({
      namaPeserta: '',
      nik: '',
      jenjangPendidikan: 'SD',
      wilayahRumah: '',
      alamat: '',
      rt: '',
      rw: '',
      noWhatsapp: '',
      jumlahPendapatanKeluarga: 0,
      jumlahTanggunganKeluarga: 0,
      jenisBansosYangDiterima: 'PKH',
      jenisBantuanUsaha: 'Modal Usaha',
      tulisBantuannya: '',
      memilikiRekeningTabungan: 'Tidak',
      noWhatsappPendamping: '',
      memilikiUsaha: 'Tidak',
      clusterUsaha: 'Kuliner',
      klasifikasiCluster: 'Mikro',
      produkUsaha: '',
      namaPengelolaUsaha: '',
      kapanMemulaiUsaha: '',
      lamaUsaha: '',
      lokasiUsahaSatuRumah: 'Ya',
      wilayahUsaha: '',
      luasTanahUsaha: 0,
      luasBangunanUsaha: 0,
      dayaListrik: '450 VA',
      memilikiKaryawan: 'Tidak',
      jumlahKaryawan: 0,
      kemampuanProdukHarian: 0,
      izinSertifikatUsaha: 'Tidak Ada',
      tergabungKelompokUsaha: 'Tidak',
      namaKelompokUsaha: '',
      jumlahAnggotaKelompok: 0,
      jenisAsesmen: 'Mandiri',
      deskripsiUsaha: '',
      tujuanPermohonanBantuan: '',
      faktorPenunjangProduksi: '',
      faktorPenunjangSDM: '',
      faktorPenunjangPemasaran: '',
      faktorKendalaProduksi: '',
      faktorKendalaSDM: '',
      faktorKendalaPemasaran: '',
      lokasiPemasaran: '',
      metodePemasaran: 'Offline',
      kebutuhanPelatihan: '',
      jumlahHariKerja: 0,
      omzetPerbulan: 0,
      biayaPerbulan: 0,
      totalPenghasilanBersih: 0,
      pendapatanSebelumBantuan: 0
    });
  };

  const handleEdit = (item: PemberdayaanData) => {
    setPemberdayaanData(item);
    setFormData({ ...item });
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

  const getStats = () => {
    const memilikiUsaha = data.filter(item => item.memilikiUsaha === 'Ya');
    const totalOmzet = memilikiUsaha.reduce((sum, item) => sum + item.omzetPerbulan, 0);
    const totalBantuan = data.reduce((sum, item) => sum + item.jumlahPendapatanKeluarga, 0);
    
    return {
      memilikiUsaha: memilikiUsaha.length,
      totalOmzet,
      totalBantuan
    };
  };

  const stats = getStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Input Pemberdayaan</h1>
          <p className="text-gray-600">Modul A-L untuk pendataan dan pemberdayaan KMP</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-4 sm:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Tambah Data</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Cari nama, NIK, atau produk usaha..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <select
            value={usahaFilter}
            onChange={(e) => setUsahaFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Semua Status Usaha</option>
            <option value="Ya">Memiliki Usaha</option>
            <option value="Tidak">Tidak Memiliki Usaha</option>
          </select>

          <select
            value={clusterFilter}
            onChange={(e) => setClusterFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Semua Cluster</option>
            {clusterOptions.map(cluster => (
              <option key={cluster} value={cluster}>{cluster}</option>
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <TrendingUp className="text-blue-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">KMP Memiliki Usaha</h3>
              <p className="text-3xl font-bold text-blue-600 mt-1">{stats.memilikiUsaha}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <Briefcase className="text-green-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Omzet</h3>
              <p className="text-xl font-bold text-green-600 mt-1">{formatCurrency(stats.totalOmzet)}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <Users className="text-orange-500 mr-3" size={24} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total KMP</h3>
              <p className="text-3xl font-bold text-orange-600 mt-1">{data.length}</p>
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Peserta</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">NIK</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status Usaha</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cluster Usaha</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Produk</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Omzet/Bulan</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Penghasilan Bersih</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{item.namaPeserta}</div>
                    <div className="text-sm text-gray-500">{item.wilayahRumah}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.nik}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      item.memilikiUsaha === 'Ya' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {item.memilikiUsaha === 'Ya' ? 'Memiliki Usaha' : 'Tidak Usaha'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.memilikiUsaha === 'Ya' ? item.clusterUsaha : '-'}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {item.memilikiUsaha === 'Ya' ? item.produkUsaha || '-' : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.memilikiUsaha === 'Ya' && item.omzetPerbulan > 0 
                      ? formatCurrency(item.omzetPerbulan) 
                      : '-'
                    }
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.memilikiUsaha === 'Ya' && item.totalPenghasilanBersih > 0 
                      ? formatCurrency(item.totalPenghasilanBersih) 
                      : '-'
                    }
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
          setPemberdayaanData(null);
          resetFormData();
        }}
        title={editingData ? 'Edit Data Pemberdayaan' : 'Tambah Data Pemberdayaan'}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section A: IDENTITAS */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">A. IDENTITAS</h4>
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
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Jenjang Pendidikan</label>
                <select
                  value={formData.jenjangPendidikan}
                  onChange={(e) => setFormData({...formData, jenjangPendidikan: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  {pendidikanOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              <FormInput
                label="Wilayah Rumah"
                type="text"
                value={formData.wilayahRumah}
                onChange={(e) => setFormData({...formData, wilayahRumah: e.target.value})}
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
                label="No WhatsApp"
                type="tel"
                value={formData.noWhatsapp}
                onChange={(e) => setFormData({...formData, noWhatsapp: e.target.value})}
                required
              />
              <FormInput
                label="Jumlah Pendapatan Keluarga (Rp)"
                type="number"
                value={formData.jumlahPendapatanKeluarga.toString()}
                onChange={(e) => setFormData({...formData, jumlahPendapatanKeluarga: parseInt(e.target.value) || 0})}
              />
              <FormInput
                label="Jumlah Tanggungan Keluarga"
                type="number"
                value={formData.jumlahTanggunganKeluarga.toString()}
                onChange={(e) => setFormData({...formData, jumlahTanggunganKeluarga: parseInt(e.target.value) || 0})}
              />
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

          {/* Section B: IDENTITAS TAMBAHAN */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">B. IDENTITAS TAMBAHAN</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Jenis Bansos Yang Diterima</label>
                <select
                  value={formData.jenisBansosYangDiterima}
                  onChange={(e) => setFormData({...formData, jenisBansosYangDiterima: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {bansosOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Jenis Bantuan Usaha Yang Diterima</label>
                <select
                  value={formData.jenisBantuanUsaha}
                  onChange={(e) => setFormData({...formData, jenisBantuanUsaha: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {bantuanUsahaOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              <FormInput
                label="Tulis Jenis Bantuannya"
                type="text"
                value={formData.tulisBantuannya}
                onChange={(e) => setFormData({...formData, tulisBantuannya: e.target.value})}
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Memiliki Rekening Tabungan Bank Non Bansos?</label>
                <select
                  value={formData.memilikiRekeningTabungan}
                  onChange={(e) => setFormData({...formData, memilikiRekeningTabungan: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="Ya">Ya</option>
                  <option value="Tidak">Tidak</option>
                </select>
              </div>
              <FormInput
                label="No WhatsApp Pendamping"
                type="tel"
                value={formData.noWhatsappPendamping}
                onChange={(e) => setFormData({...formData, noWhatsappPendamping: e.target.value})}
              />
            </div>
          </div>

          {/* Section C: INFORMASI USAHA */}
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">C. INFORMASI USAHA</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Memiliki Usaha Yang Berjalan</label>
                <select
                  value={formData.memilikiUsaha}
                  onChange={(e) => setFormData({...formData, memilikiUsaha: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="Ya">Ya</option>
                  <option value="Tidak">Tidak</option>
                </select>
              </div>
              
              {formData.memilikiUsaha === 'Ya' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Cluster Usaha</label>
                    <select
                      value={formData.clusterUsaha}
                      onChange={(e) => setFormData({...formData, clusterUsaha: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      {clusterOptions.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Klasifikasi Cluster Usaha</label>
                    <select
                      value={formData.klasifikasiCluster}
                      onChange={(e) => setFormData({...formData, klasifikasiCluster: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      {klasifikasiOptions.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                  <FormInput
                    label="Produk Usaha"
                    type="text"
                    value={formData.produkUsaha}
                    onChange={(e) => setFormData({...formData, produkUsaha: e.target.value})}
                  />
                  <FormInput
                    label="Nama Pengelola Usaha"
                    type="text"
                    value={formData.namaPengelolaUsaha}
                    onChange={(e) => setFormData({...formData, namaPengelolaUsaha: e.target.value})}
                  />
                  <FormInput
                    label="Kapan Memulai Usaha"
                    type="date"
                    value={formData.kapanMemulaiUsaha}
                    onChange={(e) => setFormData({...formData, kapanMemulaiUsaha: e.target.value})}
                  />
                  <FormInput
                    label="Lama Usaha"
                    type="text"
                    value={formData.lamaUsaha}
                    onChange={(e) => setFormData({...formData, lamaUsaha: e.target.value})}
                    placeholder="Contoh: 2 Tahun 3 Bulan"
                  />
                  <FormInput
                    label="Wilayah Usaha"
                    type="text"
                    value={formData.wilayahUsaha}
                    onChange={(e) => setFormData({...formData, wilayahUsaha: e.target.value})}
                  />
                  <FormInput
                    label="Luas Tanah Tempat Usaha (M2)"
                    type="number"
                    value={formData.luasTanahUsaha.toString()}
                    onChange={(e) => setFormData({...formData, luasTanahUsaha: parseInt(e.target.value) || 0})}
                  />
                  <FormInput
                    label="Luas Bangunan Tempat Usaha (M2)"
                    type="number"
                    value={formData.luasBangunanUsaha.toString()}
                    onChange={(e) => setFormData({...formData, luasBangunanUsaha: parseInt(e.target.value) || 0})}
                  />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Daya Listrik</label>
                    <select
                      value={formData.dayaListrik}
                      onChange={(e) => setFormData({...formData, dayaListrik: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      {dayaListrikOptions.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Memiliki Karyawan Yang Dibayar Rutin</label>
                    <select
                      value={formData.memilikiKaryawan}
                      onChange={(e) => setFormData({...formData, memilikiKaryawan: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="Ya">Ya</option>
                      <option value="Tidak">Tidak</option>
                    </select>
                  </div>
                  {formData.memilikiKaryawan === 'Ya' && (
                    <FormInput
                      label="Jumlah Karyawan"
                      type="number"
                      value={formData.jumlahKaryawan.toString()}
                      onChange={(e) => setFormData({...formData, jumlahKaryawan: parseInt(e.target.value) || 0})}
                    />
                  )}
                  <FormInput
                    label="Kemampuan Produk Harian (Unit)"
                    type="number"
                    value={formData.kemampuanProdukHarian.toString()}
                    onChange={(e) => setFormData({...formData, kemampuanProdukHarian: parseInt(e.target.value) || 0})}
                  />
                </>
              )}
            </div>
          </div>

          {/* Section J: PENDAPATAN (for usaha only) */}
          {formData.memilikiUsaha === 'Ya' && (
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="text-md font-medium text-gray-900 mb-4">J. PENDAPATAN</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormInput
                  label="Jumlah Hari Kerja Sebulan"
                  type="number"
                  value={formData.jumlahHariKerja.toString()}
                  onChange={(e) => setFormData({...formData, jumlahHariKerja: parseInt(e.target.value) || 0})}
                />
                <FormInput
                  label="Omzet Perbulan (Rp)"
                  type="number"
                  value={formData.omzetPerbulan.toString()}
                  onChange={(e) => {
                    const omzet = parseInt(e.target.value) || 0;
                    const biaya = formData.biayaPerbulan;
                    setFormData({
                      ...formData, 
                      omzetPerbulan: omzet,
                      totalPenghasilanBersih: omzet - biaya
                    });
                  }}
                />
                <FormInput
                  label="Biaya Yang Dikeluarkan Perbulan (Rp)"
                  type="number"
                  value={formData.biayaPerbulan.toString()}
                  onChange={(e) => {
                    const biaya = parseInt(e.target.value) || 0;
                    const omzet = formData.omzetPerbulan;
                    setFormData({
                      ...formData, 
                      biayaPerbulan: biaya,
                      totalPenghasilanBersih: omzet - biaya
                    });
                  }}
                />
                <FormInput
                  label="Total Penghasilan Bersih Perbulan (Rp)"
                  type="number"
                  value={formData.totalPenghasilanBersih.toString()}
                  onChange={(e) => setFormData({...formData, totalPenghasilanBersih: parseInt(e.target.value) || 0})}
                />
                <FormInput
                  label="Pendapatan Sebelum Mendapatkan Bantuan (Rp)"
                  type="number"
                  value={formData.pendapatanSebelumBantuan.toString()}
                  onChange={(e) => setFormData({...formData, pendapatanSebelumBantuan: parseInt(e.target.value) || 0})}
                />
              </div>
            </div>
          )}

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                setPemberdayaanData(null);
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

export default InputPemberdayaan;