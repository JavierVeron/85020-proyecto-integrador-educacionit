import { createContext } from "react";

export const ModalContext = createContext();

const ModalContextProvider = ({children}) => {
    const mostrarNotificacion = (texto, tipo="success") => {
        Swal.fire({
            position: "top-end",
            icon: (tipo == "success") ? "success" : (tipo == "warning") ? "warning" : "danger",
            title: texto,
            showConfirmButton: false,
            timer: 1000
        });
    }

    const mostrarModal = (texto, tipo, accion) => {
        Swal.fire(
            {
                title: "Atención!",
                text: texto,
                icon: (tipo == "success") ? "success" : (tipo == "warning") ? "warning" : "danger",
                showCancelButton: true,
                confirmButtonText: "Aceptar",
                cancelButtonText: "Cancelar"
            }
        ).then((result) => {
            if (result.isConfirmed) {
                accion();
                mostrarNotificacion("Se eliminó el Producto!");
            }
        });
    };

    return <ModalContext.Provider value={{mostrarNotificacion, mostrarModal}}>
        {children}
    </ModalContext.Provider>
}

export default ModalContextProvider