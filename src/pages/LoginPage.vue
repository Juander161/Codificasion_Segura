<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Inicio de Sesión</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true" class="ion-padding">
      <div class="login-container">
        <!-- Logo o título de la app -->
        <div class="app-logo">
          <ion-icon :icon="lockClosedOutline" size="large" color="primary"></ion-icon>
          <h1>PractCodeSegu App</h1>
          <p class="subtitle">Sistema de Autenticación Segura</p>
        </div>

        <!-- Formulario de Login -->
        <form @submit.prevent="handleLogin">
          <ion-card>
            <ion-card-header>
              <ion-card-title>Acceder a tu cuenta</ion-card-title>
            </ion-card-header>

            <ion-card-content>
              <!-- Campo de Email -->
              <ion-item 
                :class="{ 'ion-invalid': emailError && emailTouched }"
                class="input-item"
              >
                <ion-label position="floating">Correo Electrónico</ion-label>
                <ion-input
                  v-model="formData.email"
                  type="email"
                  placeholder="usuario@ejemplo.com"
                  autocomplete="email"
                  @ionBlur="validateEmailField"
                  @ionInput="emailTouched = true"
                  :disabled="loading"
                ></ion-input>
                <ion-icon 
                  slot="start" 
                  :icon="mailOutline"
                ></ion-icon>
              </ion-item>
              <ion-note 
                v-if="emailError && emailTouched" 
                color="danger"
                class="error-note"
              >
                {{ emailError }}
              </ion-note>

              <!-- Campo de Contraseña -->
              <ion-item 
                :class="{ 'ion-invalid': passwordError && passwordTouched }"
                class="input-item"
              >
                <ion-label position="floating">Contraseña</ion-label>
                <ion-input
                  v-model="formData.password"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="Tu contraseña"
                  autocomplete="current-password"
                  @ionBlur="validatePasswordField"
                  @ionInput="passwordTouched = true"
                  :disabled="loading"
                ></ion-input>
                <ion-icon 
                  slot="start" 
                  :icon="lockClosedOutline"
                ></ion-icon>
                <ion-icon 
                  slot="end" 
                  :icon="showPassword ? eyeOffOutline : eyeOutline"
                  @click="togglePasswordVisibility"
                  class="password-toggle"
                ></ion-icon>
              </ion-item>
              <ion-note 
                v-if="passwordError && passwordTouched" 
                color="danger"
                class="error-note"
              >
                {{ passwordError }}
              </ion-note>

              <!-- Recordar sesión -->
              <ion-item lines="none" class="remember-item">
                <ion-checkbox v-model="rememberMe" slot="start"></ion-checkbox>
                <ion-label>Recordar sesión</ion-label>
              </ion-item>

              <!-- Mensaje de error general -->
              <ion-note 
                v-if="generalError" 
                color="danger"
                class="general-error"
              >
                <ion-icon :icon="alertCircleOutline"></ion-icon>
                {{ generalError }}
              </ion-note>

              <!-- Botón de Login -->
              <ion-button
                expand="block"
                type="submit"
                :disabled="loading || !isFormValid"
                class="login-button"
              >
                <ion-spinner v-if="loading" name="crescent"></ion-spinner>
                <span v-else>Iniciar Sesión</span>
              </ion-button>

              <!-- Links adicionales -->
              <div class="additional-links">
                <ion-button 
                  fill="clear" 
                  size="small"
                  @click="showForgotPassword"
                >
                  ¿Olvidaste tu contraseña?
                </ion-button>
              </div>
            </ion-card-content>
          </ion-card>

          <!-- Link a registro -->
          <div class="register-link">
            <p>
              ¿No tienes cuenta?
              <ion-button fill="clear" @click="goToRegister">
                Regístrate aquí
              </ion-button>
            </p>
          </div>
        </form>

        <!-- Información de seguridad -->
        <div class="security-info">
          <ion-icon :icon="shieldCheckmarkOutline" color="success"></ion-icon>
          <p>
            Conexión segura con cifrado HTTPS<br/>
            <small>Tus datos están protegidos</small>
          </p>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonIcon,
  IonNote,
  IonCheckbox,
  IonSpinner,
  alertController,
  toastController,
} from '@ionic/vue';
import {
  lockClosedOutline,
  mailOutline,
  eyeOutline,
  eyeOffOutline,
  alertCircleOutline,
  shieldCheckmarkOutline,
} from 'ionicons/icons';

import { authService } from '../services/authService';
import { validateEmail, validatePassword } from '../utils/validators';

const router = useRouter();

// Estado del formulario
const formData = ref({
  email: '',
  password: '',
});

// Estado de UI
const loading = ref(false);
const showPassword = ref(false);
const rememberMe = ref(false);

// Estado de validación
const emailTouched = ref(false);
const passwordTouched = ref(false);
const emailError = ref('');
const passwordError = ref('');
const generalError = ref('');

/**
 * Valida el campo de email
 */
const validateEmailField = () => {
  emailTouched.value = true;
  const validation = validateEmail(formData.value.email);
  emailError.value = validation.valid ? '' : validation.error || '';
};

/**
 * Valida el campo de contraseña
 */
const validatePasswordField = () => {
  passwordTouched.value = true;
  const validation = validatePassword(formData.value.password);
  passwordError.value = validation.valid ? '' : validation.error || '';
};

/**
 * Verifica si el formulario es válido
 */
const isFormValid = computed(() => {
  return (
    formData.value.email.length > 0 &&
    formData.value.password.length > 0 &&
    !emailError.value &&
    !passwordError.value
  );
});

/**
 * Alterna la visibilidad de la contraseña
 */
const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};

/**
 * Maneja el envío del formulario de login
 */
const handleLogin = async () => {
  // Validar campos
  validateEmailField();
  validatePasswordField();

  if (!isFormValid.value) {
    generalError.value = 'Por favor, corrige los errores en el formulario';
    return;
  }

  loading.value = true;
  generalError.value = '';

  try {
    // Intentar iniciar sesión
    const result = await authService.login({
      email: formData.value.email,
      password: formData.value.password,
    });

    if (result.success) {
      // Mostrar mensaje de éxito
      await showSuccessToast('Inicio de sesión exitoso');

      // Redirigir a la página principal
      await router.push('/home');
    } else {
      // Mostrar error
      generalError.value = result.message || 'Error al iniciar sesión';
      
      // Limpiar contraseña por seguridad
      formData.value.password = '';
      passwordTouched.value = false;
    }
  } catch (error: any) {
    console.error('Error en login:', error);
    generalError.value = 'Error de conexión. Verifica tu internet';
    
    // Limpiar contraseña por seguridad
    formData.value.password = '';
    passwordTouched.value = false;
  } finally {
    loading.value = false;
  }
};

/**
 * Muestra diálogo de recuperación de contraseña
 */
const showForgotPassword = async () => {
  const alert = await alertController.create({
    header: 'Recuperar Contraseña',
    message: 'Ingresa tu correo electrónico para recibir instrucciones de recuperación.',
    inputs: [
      {
        name: 'email',
        type: 'email',
        placeholder: 'correo@ejemplo.com',
      },
    ],
    buttons: [
      {
        text: 'Cancelar',
        role: 'cancel',
      },
      {
        text: 'Enviar',
        handler: async (data) => {
          if (data.email) {
            const result = await authService.requestPasswordReset(data.email);
            
            if (result.success) {
              await showSuccessToast(result.message || 'Revisa tu correo');
            } else {
              await showErrorToast(result.message || 'Error al enviar correo');
            }
          }
        },
      },
    ],
  });

  await alert.present();
};

/**
 * Navega a la página de registro
 */
const goToRegister = () => {
  router.push('/register');
};

/**
 * Muestra un toast de éxito
 */
const showSuccessToast = async (message: string) => {
  const toast = await toastController.create({
    message,
    duration: 3000,
    color: 'success',
    position: 'top',
  });
  await toast.present();
};

/**
 * Muestra un toast de error
 */
const showErrorToast = async (message: string) => {
  const toast = await toastController.create({
    message,
    duration: 3000,
    color: 'danger',
    position: 'top',
  });
  await toast.present();
};
</script>

<style scoped>
.login-container {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
}

.app-logo {
  text-align: center;
  margin: 40px 0 30px;
}

.app-logo ion-icon {
  font-size: 64px;
  margin-bottom: 15px;
}

.app-logo h1 {
  font-size: 28px;
  font-weight: bold;
  margin: 10px 0;
  color: var(--ion-color-primary);
}

.subtitle {
  color: var(--ion-color-medium);
  font-size: 14px;
  margin: 5px 0;
}

ion-card {
  margin: 20px 0;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.input-item {
  margin-bottom: 20px;
}

.error-note {
  display: block;
  margin: -15px 0 15px 16px;
  font-size: 12px;
}

.general-error {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 15px 0;
  padding: 12px;
  background: rgba(var(--ion-color-danger-rgb), 0.1);
  border-radius: 8px;
}

.password-toggle {
  cursor: pointer;
  font-size: 24px;
}

.remember-item {
  margin: 15px 0;
}

.login-button {
  margin-top: 20px;
  --border-radius: 8px;
  height: 50px;
  font-weight: 600;
}

.additional-links {
  text-align: center;
  margin-top: 10px;
}

.register-link {
  text-align: center;
  margin: 20px 0;
}

.register-link p {
  color: var(--ion-color-medium);
  font-size: 14px;
}

.security-info {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 30px;
  padding: 15px;
  background: rgba(var(--ion-color-success-rgb), 0.1);
  border-radius: 8px;
}

.security-info p {
  margin: 0;
  font-size: 12px;
  color: var(--ion-color-success);
  text-align: center;
}

.security-info small {
  color: var(--ion-color-medium);
}

/* Estados de validación */
.ion-invalid {
  --highlight-color-invalid: var(--ion-color-danger);
}
</style>

