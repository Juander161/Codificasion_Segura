import axios, { AxiosHeaders } from 'axios'; // Importa la librería axios para hacer solicitudes HTTP
import { secureStorage } from '../storage/secureStorage'; // Importa una utilidad personalizada para el almacenamiento seguro

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE, // Establece la URL base de la API desde una variable de entorno
});

// Interceptor para agregar el token de autenticación a cada solicitud
api.interceptors.request.use(async (config) => {
  const token = await secureStorage.getToken(); // Obtiene el token de almacenamiento seguro

  if (token) {
    if (!config.headers) config.headers = new AxiosHeaders(); // Asegura que los encabezados estén definidos
    (config.headers as AxiosHeaders).set('Authorization', `Bearer ${token}`); // Agrega el token al encabezado de autorización
    (config.headers as AxiosHeaders).set('Accept', 'application/json'); // Define el tipo de contenido aceptado
  }

  return config;
});

// Interceptor para manejar respuestas y errores
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const status = error?.response?.status ?? 0;

    if (status === 401) {
      // Opcional: refrescar token aquí antes de hacer logout
      await secureStorage.clear();
    }

    const message =
      status >= 500
        ? 'Servidor no disponible. Intenta más tarde.'
        : error?.response?.data?.message ?? 'Solicitud inválida.';

    return Promise.reject({ status, message });
  }
);

export default api;
