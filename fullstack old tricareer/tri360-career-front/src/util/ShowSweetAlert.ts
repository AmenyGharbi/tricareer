import Swal, { SweetAlertIcon } from 'sweetalert2';

const ShowSweetAlert = async (type: SweetAlertIcon, msg: string) => {
  const toast = Swal.mixin({
    toast: true,
    position: 'top-right',
    showConfirmButton: false,
    timer: 3000,
  });
  toast.fire({
    icon: type,
    title: msg,
    padding: '10px 20px',
  });
};

export default ShowSweetAlert;
