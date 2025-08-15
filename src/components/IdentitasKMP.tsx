import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter, Download, Edit, Trash2, Eye } from 'lucide-react';
import Modal from './ui/Modal';
import FormInput from './ui/FormInput';
import { kmpData } from '../data/kmpData';

interface KMPData {
  id: number;
  no: number;
  namaPeserta: string;
  nik: string;
  nomorKK: string;
  statusKepesertaan: string;
  alamat: string;
  rt: string;
  rw: string;
  desa: string;
  kecamatan: string;
  kelompok: string;
  desil: string;
  alasanNonAktif: string;
  keterangan: string;
  catatan: string;
}

const IdentitasKMP: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState<KMPData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [kelompokFilter, setKelompokFilter] = useState('');
  const [data, setData] = useState<KMPData[]>(kmpData);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const [formData, setFormData] = useState({
    namaPeserta: '',
    nik: '',
    nomorKK: '',
    statusKepesertaan: 'Aktif',
    alamat: '',
    rt: '001',
    rw: '001',
    desa: 'Mekarsari',
    kecamatan: 'Pasirjambu',
    kelompok: 'Mekar-1',
    desil: '1',
    alasanNonAktif: '',
    keterangan: '',
    catatan: ''
  });

  const statusOptions = ['Aktif', 'Tidak Aktif'];
  const rtOptions = ['001', '002', '003', '004'];
  const rwOptions = ['001', '002', '003', '004', '005', '006', '007', '008', '009', '010', '011', '012', '013'];
  const kelompokOptions = ['Mekar-1', 'Mekar-2', 'Mekar-3', 'Mekar-4', 'Mekar-5', 'Mekar-6', 'Mekar-7', 'Mekar-8', 'Mekar-9', 'Mekar-10', 'Mekar-11', 'Mekar-12'];
  const desilOptions = ['1', '2', '3', '4', '5', '6-10'];
  const alasanNonAktifOptions = ['Graduasi Alami', 'Graduasi Mandiri'];

  const getKeteranganOptions = (alasan: string) => {
    if (alasan === 'Graduasi Alami') {
      return ['Meninggal', 'Non Komponen / Habis Komponen', 'Pindah Alamat', 'Tidak Ditemukan', 'Tidak Melaksanakan Komitmen'];
    } else if (alasan === 'Graduasi Mandiri') {
      return ['Graduasi Mandiri', 'Graduasi Sejahtera', 'Graduasi Mandiri Sejahtera'];
    }
    return [];
  };

  // Filter data
  const filteredData = data.filter(item => {
    const matchesSearch = 
      item.namaPeserta.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.nik.includes(searchTerm) ||
      item.nomorKK.includes(searchTerm);
    const matchesStatus = !statusFilter || item.statusKepesertaan === statusFilter;
    const matchesKelompok = !kelompokFilter || item.kelompok === kelompokFilter;
    
    return matchesSearch && matchesStatus && matchesKelompok;
  });

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingData) {
      // Edit existing data
      setData(data.map(item => 
        item.id === editingData.id 
          ? { ...editingData, ...formData }
          : item
      ));
    } else {
      // Add new data
      const newData: KMPData = {
        id: Date.now(),
        no: data.length + 1,
        ...formData
      };
      setData([...data, newData]);
    }
    
    setIsModalOpen(false);
    setEditingData(null);
    setFormData({
      namaPeserta: '',
      nik: '',
      nomorKK: '',
      statusKepesertaan: 'Aktif',
      alamat: '',
      rt: '001',
      rw: '001',
      desa: 'Mekarsari',
      kecamatan: 'Pasirjambu',
      kelompok: 'Mekar-1',
      desil: '1',
      alasanNonAktif: '',
      keterangan: '',
      catatan: ''
    });
  };

  const handleEdit = (item: KMPData) => {
    setEditingData(item);
    setFormData({
      namaPeserta: item.namaPeserta,
      nik: item.nik,
      nomorKK: item.nomorKK,
      statusKepesertaan: item.statusKepesertaan,
      alamat: item.alamat,
      rt: item.rt,
      rw: item.rw,
      desa: item.desa,
      kecamatan: item.kecamatan,
      kelompok: item.kelompok,
      desil: item.desil,
      alasanNonAktif: item.alasanNonAktif,
      keterangan: item.keterangan,
      catatan: item.catatan
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
      setData(data.filter(item => item.id !== id));
    }
  };

  const handleExport = () => {
    // Demo export functionality
    alert('Export ke Excel berhasil! (Demo mode)');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Identitas KMP</h1>
          <p className="text-gray-600">Kelola data identitas Keluarga Penerima Manfaat</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-4 sm:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Tambah KMP</span>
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Total KMP</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">{data.length}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">KMP Aktif</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {data.filter(item => item.statusKepesertaan === 'Aktif').length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">KMP Tidak Aktif</h3>
          <p className="text-3xl font-bold text-red-600 mt-2">
            {data.filter(item => item.statusKepesertaan === 'Tidak Aktif').length}
          </p>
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Alamat</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kelompok</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.no}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{item.namaPeserta}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.nik}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      item.statusKepesertaan === 'Aktif' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {item.statusKepesertaan}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {item.alamat} RT.{item.rt} RW.{item.rw}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.kelompok}</td>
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

        {/* Pagination */}
        <div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <p className="text-sm text-gray-700">
                Menampilkan {indexOfFirstItem + 1} sampai {Math.min(indexOfLastItem, filteredData.length)} dari {filteredData.length} data
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Prev
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNum = currentPage <= 3 ? i + 1 : currentPage - 2 + i;
                return pageNum <= totalPages ? (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-1 border rounded-md text-sm ${
                      currentPage === pageNum
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                ) : null;
              })}
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingData(null);
          setFormData({
            namaPeserta: '',
            nik: '',
            nomorKK: '',
            statusKepesertaan: 'Aktif',
            alamat: '',
            rt: '001',
            rw: '001',
            desa: 'Mekarsari',
            kecamatan: 'Pasirjambu',
            kelompok: 'Mekar-1',
            desil: '1',
            alasanNonAktif: '',
            keterangan: '',
            catatan: ''
          });
        }}
        title={editingData ? 'Edit Data KMP' : 'Tambah Data KMP'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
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
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status Kepesertaan</label>
              <select
                value={formData.statusKepesertaan}
                onChange={(e) => setFormData({...formData, statusKepesertaan: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                {statusOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <FormInput
              label="Alamat"
              type="textarea"
              value={formData.alamat}
              onChange={(e) => setFormData({...formData, alamat: e.target.value})}
              rows={3}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">RT</label>
              <select
                value={formData.rt}
                onChange={(e) => setFormData({...formData, rt: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {rtOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">RW</label>
              <select
                value={formData.rw}
                onChange={(e) => setFormData({...formData, rw: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {rwOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Kelompok</label>
              <select
                value={formData.kelompok}
                onChange={(e) => setFormData({...formData, kelompok: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {kelompokOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Desil</label>
              <select
                value={formData.desil}
                onChange={(e) => setFormData({...formData, desil: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {desilOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>

          {formData.statusKepesertaan === 'Tidak Aktif' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Alasan Non Aktif</label>
                <select
                  value={formData.alasanNonAktif}
                  onChange={(e) => setFormData({...formData, alasanNonAktif: e.target.value, keterangan: ''})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Pilih Alasan</option>
                  {alasanNonAktifOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              {formData.alasanNonAktif && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Keterangan</label>
                  <select
                    value={formData.keterangan}
                    onChange={(e) => setFormData({...formData, keterangan: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Pilih Keterangan</option>
                    {getKeteranganOptions(formData.alasanNonAktif).map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          <FormInput
            label="Catatan"
            type="textarea"
            value={formData.catatan}
            onChange={(e) => setFormData({...formData, catatan: e.target.value})}
            rows={3}
          />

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

export default IdentitasKMP;