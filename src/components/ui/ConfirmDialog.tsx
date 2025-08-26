import React from 'react';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { hideConfirmation } from '../../store/slices/uiSlice';
import Modal from './Modal';
import Button from './Button';

/**
 * 确认对话框组件
 */
const ConfirmDialog: React.FC = () => {
  const dispatch = useAppDispatch();
  const confirmation = useAppSelector(state => state.ui.confirmation);

  const handleConfirm = () => {
    confirmation.onConfirm?.();
    dispatch(hideConfirmation());
  };

  const handleCancel = () => {
    confirmation.onCancel?.();
    dispatch(hideConfirmation());
  };

  return (
    <Modal
      open={confirmation.open}
      onClose={handleCancel}
      title={confirmation.title}
      size="sm"
      footer={
        <div className="flex justify-end space-x-3">
          <Button
            variant="outline"
            onClick={handleCancel}
          >
            {confirmation.cancelText || '取消'}
          </Button>
          <Button
            variant={confirmation.type === 'danger' ? 'danger' : 'primary'}
            onClick={handleConfirm}
          >
            {confirmation.confirmText || '确认'}
          </Button>
        </div>
      }
    >
      <p className="text-neutral-700">{confirmation.message}</p>
    </Modal>
  );
};

export default ConfirmDialog;