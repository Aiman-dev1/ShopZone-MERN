import Modal from './Modal'
import { FiAlertTriangle } from 'react-icons/fi'

const ConfirmModal = ({ isOpen, onClose, onConfirm, title = 'Are you sure?', message = 'This action cannot be undone.', loading }) => (
  <Modal isOpen={isOpen} onClose={onClose} title={title}>
    <div className="text-center">
      <div className="mx-auto flex items-center justify-center h-14 w-14 rounded-full bg-red-100 mb-4">
        <FiAlertTriangle className="text-red-500" size={28} />
      </div>
      <p className="text-gray-600 mb-6">{message}</p>
      <div className="flex gap-3 justify-center">
        <button onClick={onClose} className="btn-outline">Cancel</button>
        <button onClick={onConfirm} disabled={loading} className="btn-danger">
          {loading ? 'Deleting...' : 'Yes, Delete'}
        </button>
      </div>
    </div>
  </Modal>
)
export default ConfirmModal
