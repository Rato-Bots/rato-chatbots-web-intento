import { ContactFormData } from '../types';

/**
 * Simula el envío de datos del formulario a un backend.
 * En un entorno real, aquí iría un fetch() o axios.post().
 */
export const submitContactForm = async (data: ContactFormData): Promise<void> => {
  return new Promise((resolve) => {
    // Simular latencia de red
    console.log("Enviando datos al servicio (mock):", data);
    
    setTimeout(() => {
      resolve();
    }, 1500);
  });
};