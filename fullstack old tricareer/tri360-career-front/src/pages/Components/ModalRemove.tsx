import { FC, useEffect } from 'react';
import Swal from 'sweetalert2';

interface ModalRemoveProps {
  title?: string;
  message: string;
  open: boolean;
  openSucess: boolean;
  onConfirm: () => void;
  onClose?: () => void;
}

const ModalRemove: FC<ModalRemoveProps> = ({ title = "Confirm Delete", message, open, openSucess, onConfirm, onClose }) => {
  useEffect(() => {
    if (open) {
      showAlert(message, title);
    }
  }, [open, message, title]);

  useEffect(() => {
    if (openSucess) {
      showAlertSuccess();
    }
  }, [openSucess]);

  const showAlert = async (message: string, title: string) => {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: 'btn btn-secondary',
        cancelButton: 'btn btn-dark ltr:mr-3 rtl:ml-3',
        popup: 'sweet-alerts',
      },
      buttonsStyling: false,
    });

    swalWithBootstrapButtons
      .fire({
        title: title,
        text: message,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, delete it!',
        cancelButtonText: 'No, cancel!',
        reverseButtons: true,
        padding: '2em',
      })
      .then((result) => {
        if (result.value) {
          onConfirm();
        } else if (result.dismiss === Swal.DismissReason.cancel) {
          if (onClose) onClose();
          swalWithBootstrapButtons.fire('Cancelled', 'Your imaginary file is safe :)', 'error');
        }
      });
  };

  const showAlertSuccess = async () => {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: 'btn btn-secondary',
        cancelButton: 'btn btn-dark ltr:mr-3 rtl:ml-3',
        popup: 'sweet-alerts',
      },
      buttonsStyling: false,
    });

    swalWithBootstrapButtons.fire('Deleted!', 'Your file has been deleted.', 'success');
  };

  return <div></div>;
};

export default ModalRemove;
