import { useState, useEffect } from 'react'
import { FiSearch, FiTrash2 } from 'react-icons/fi'
import { getAllUsers, deleteUser } from '../../api/axios'
import { formatDate } from '../../utils/helpers'
import ConfirmModal from '../../components/ui/ConfirmModal'
import Spinner from '../../components/ui/Spinner'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const AdminUsers = () => {
  const { user: me } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [deleteModal, setDeleteModal] = useState({ open: false, id: null })
  const [deleting, setDeleting] = useState(false)

  const fetch = async () => {
    setLoading(true)
    try { const { data } = await getAllUsers(); setUsers(data) }
    catch { toast.error('Failed to load users') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [])

  const handleDelete = async () => {
    setDeleting(true)
    try { await deleteUser(deleteModal.id); toast.success('User deleted'); fetch() }
    catch { toast.error('Failed to delete user') }
    finally { setDeleting(false); setDeleteModal({ open: false, id: null }) }
  }

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary">Users</h1>
        <p className="text-gray-500 text-sm mt-1">{users.length} registered users</p>
      </div>

      {/* Search */}
      <div className="card p-4 mb-6">
        <div className="relative max-w-xs">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search users..." className="input-field pl-9 py-2 text-sm" />
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {loading ? <Spinner center /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  {['User', 'Email', 'Role', 'Joined', 'Actions'].map(h => (
                    <th key={h} className="text-left py-3 px-4 text-gray-500 font-medium text-xs uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(u => (
                  <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                          {u.name?.[0]?.toUpperCase()}
                        </div>
                        <span className="font-semibold text-gray-800">{u.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-500">{u.email}</td>
                    <td className="py-3 px-4">
                      <span className={`badge px-2.5 py-0.5 ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-400">{formatDate(u.createdAt)}</td>
                    <td className="py-3 px-4">
                      {u._id !== me?._id ? (
                        <button onClick={() => setDeleteModal({ open: true, id: u._id })}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                          <FiTrash2 size={15} />
                        </button>
                      ) : (
                        <span className="text-xs text-gray-400 px-2">You</span>
                      )}
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={5} className="py-12 text-center text-gray-400">No users found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, id: null })}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete User?"
        message="This will permanently delete the user and all their data."
      />
    </div>
  )
}
export default AdminUsers
