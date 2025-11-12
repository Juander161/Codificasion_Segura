<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Panel Principal</ion-title>
        <ion-buttons slot="end">
          <ion-button @click="handleLogout">
            <ion-icon :icon="logOutOutline"></ion-icon>
            Salir
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <!-- Información del usuario -->
      <div class="user-info-card">
        <ion-card>
          <ion-card-header>
            <div class="user-header">
              <ion-avatar class="user-avatar">
                <ion-icon :icon="personCircleOutline"></ion-icon>
              </ion-avatar>
              <div>
                <ion-card-title>{{ currentUser?.username || 'Usuario' }}</ion-card-title>
                <ion-card-subtitle>{{ currentUser?.email || 'email@ejemplo.com' }}</ion-card-subtitle>
              </div>
            </div>
          </ion-card-header>
        </ion-card>
      </div>

      <!-- Tabs para diferentes secciones -->
      <ion-segment v-model="selectedTab" @ionChange="onTabChange">
        <ion-segment-button value="tareas">
          <ion-icon :icon="listOutline"></ion-icon>
          <ion-label>Tareas</ion-label>
        </ion-segment-button>
        <ion-segment-button value="notas">
          <ion-icon :icon="documentTextOutline"></ion-icon>
          <ion-label>Notas</ion-label>
        </ion-segment-button>
        <ion-segment-button value="perfil">
          <ion-icon :icon="personOutline"></ion-icon>
          <ion-label>Perfil</ion-label>
        </ion-segment-button>
      </ion-segment>

      <!-- Contenido de Tareas -->
      <div v-if="selectedTab === 'tareas'" class="content-section">
        <div class="section-header">
          <h2>Gestión de Tareas</h2>
          <ion-button @click="openAddTaskModal">
            <ion-icon :icon="addOutline" slot="start"></ion-icon>
            Nueva Tarea
          </ion-button>
        </div>

        <!-- Lista de tareas -->
        <ion-card v-if="loading" class="loading-card">
          <ion-card-content>
            <ion-spinner></ion-spinner>
            <p>Cargando tareas...</p>
          </ion-card-content>
        </ion-card>

        <div v-else-if="tasks.length === 0" class="empty-state">
          <ion-icon :icon="checkboxOutline" size="large"></ion-icon>
          <p>No tienes tareas aún</p>
          <ion-button @click="openAddTaskModal">Crear primera tarea</ion-button>
        </div>

        <ion-card v-for="task in tasks" :key="task.id" class="task-card">
          <ion-card-content>
            <div class="task-item">
              <ion-checkbox
                v-model="task.completed"
                @ionChange="updateTask(task)"
              ></ion-checkbox>
              <div class="task-info">
                <h3 :class="{ 'completed': task.completed }">{{ task.title }}</h3>
                <p v-if="task.description">{{ task.description }}</p>
                <ion-badge :color="task.completed ? 'success' : 'warning'">
                  {{ task.completed ? 'Completada' : 'Pendiente' }}
                </ion-badge>
              </div>
              <div class="task-actions">
                <ion-button fill="clear" @click="editTask(task)">
                  <ion-icon :icon="createOutline"></ion-icon>
                </ion-button>
                <ion-button fill="clear" color="danger" @click="deleteTask(task.id)">
                  <ion-icon :icon="trashOutline"></ion-icon>
                </ion-button>
              </div>
            </div>
          </ion-card-content>
        </ion-card>
      </div>

      <!-- Contenido de Notas -->
      <div v-if="selectedTab === 'notas'" class="content-section">
        <div class="section-header">
          <h2>Mis Notas</h2>
          <ion-button @click="openAddNoteModal">
            <ion-icon :icon="addOutline" slot="start"></ion-icon>
            Nueva Nota
          </ion-button>
        </div>

        <div v-if="notes.length === 0" class="empty-state">
          <ion-icon :icon="documentTextOutline" size="large"></ion-icon>
          <p>No tienes notas guardadas</p>
          <ion-button @click="openAddNoteModal">Crear primera nota</ion-button>
        </div>

        <ion-card v-for="note in notes" :key="note.id" class="note-card">
          <ion-card-header>
            <ion-card-title>{{ note.title }}</ion-card-title>
            <ion-card-subtitle>{{ formatDate(note.createdAt) }}</ion-card-subtitle>
          </ion-card-header>
          <ion-card-content>
            <p>{{ note.content }}</p>
            <div class="note-actions">
              <ion-button size="small" fill="outline" @click="editNote(note)">
                <ion-icon :icon="createOutline" slot="start"></ion-icon>
                Editar
              </ion-button>
              <ion-button size="small" fill="outline" color="danger" @click="deleteNote(note.id)">
                <ion-icon :icon="trashOutline" slot="start"></ion-icon>
                Eliminar
              </ion-button>
            </div>
          </ion-card-content>
        </ion-card>
      </div>

      <!-- Contenido de Perfil -->
      <div v-if="selectedTab === 'perfil'" class="content-section">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Información de Perfil</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <h3>Nombre de Usuario</h3>
                  <p>{{ currentUser?.username }}</p>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <h3>Correo Electrónico</h3>
                  <p>{{ currentUser?.email }}</p>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <h3>Fecha de Registro</h3>
                  <p>{{ formatDate(currentUser?.createdAt) }}</p>
                </ion-label>
              </ion-item>
            </ion-list>

            <div class="profile-actions">
              <ion-button expand="block" @click="changePasswordModal">
                <ion-icon :icon="lockClosedOutline" slot="start"></ion-icon>
                Cambiar Contraseña
              </ion-button>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Estadísticas -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Estadísticas</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <div class="stats-grid">
              <div class="stat-item">
                <h2>{{ tasks.length }}</h2>
                <p>Tareas Totales</p>
              </div>
              <div class="stat-item">
                <h2>{{ completedTasks }}</h2>
                <p>Completadas</p>
              </div>
              <div class="stat-item">
                <h2>{{ notes.length }}</h2>
                <p>Notas</p>
              </div>
            </div>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonAvatar,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonCheckbox,
  IonBadge,
  IonList,
  IonItem,
  IonSpinner,
  alertController,
  toastController,
  modalController,
} from '@ionic/vue';
import {
  logOutOutline,
  personCircleOutline,
  listOutline,
  documentTextOutline,
  personOutline,
  addOutline,
  checkboxOutline,
  createOutline,
  trashOutline,
  lockClosedOutline,
} from 'ionicons/icons';

import { authService, type User } from '../services/authService';
import api from '../services/apiClients';

const router = useRouter();

// Estado
const currentUser = ref<User | null>(null);
const selectedTab = ref('tareas');
const loading = ref(false);
const tasks = ref<any[]>([]);
const notes = ref<any[]>([]);

// Computed
const completedTasks = computed(() => {
  return tasks.value.filter(task => task.completed).length;
});

/**
 * Carga los datos del usuario al montar
 */
onMounted(async () => {
  await loadUserData();
  await loadTasks();
  await loadNotes();
});

/**
 * Carga datos del usuario
 */
const loadUserData = async () => {
  try {
    const user = await authService.getCurrentUser();
    if (user) {
      currentUser.value = user;
    }
  } catch (error) {
    console.error('Error al cargar usuario:', error);
  }
};

/**
 * Carga las tareas (simulación con JSONPlaceholder)
 */
const loadTasks = async () => {
  loading.value = true;
  try {
    const response = await api.get('/todos?_limit=10');
    tasks.value = response.data;
  } catch (error) {
    console.error('Error al cargar tareas:', error);
    // Datos de ejemplo si falla
    tasks.value = [
      { id: 1, title: 'Tarea de ejemplo 1', description: 'Descripción', completed: false },
      { id: 2, title: 'Tarea de ejemplo 2', description: 'Descripción', completed: true },
    ];
  } finally {
    loading.value = false;
  }
};

/**
 * Carga las notas (simulación con JSONPlaceholder)
 */
const loadNotes = async () => {
  try {
    const response = await api.get('/posts?_limit=5');
    notes.value = response.data.map((post: any) => ({
      id: post.id,
      title: post.title,
      content: post.body,
      createdAt: new Date().toISOString(),
    }));
  } catch (error) {
    console.error('Error al cargar notas:', error);
    notes.value = [];
  }
};

/**
 * Maneja el cambio de tab
 */
const onTabChange = (event: any) => {
  selectedTab.value = event.detail.value;
};

/**
 * Abre modal para agregar tarea
 */
const openAddTaskModal = async () => {
  const alert = await alertController.create({
    header: 'Nueva Tarea',
    inputs: [
      {
        name: 'title',
        type: 'text',
        placeholder: 'Título de la tarea',
      },
      {
        name: 'description',
        type: 'textarea',
        placeholder: 'Descripción (opcional)',
      },
    ],
    buttons: [
      {
        text: 'Cancelar',
        role: 'cancel',
      },
      {
        text: 'Crear',
        handler: async (data) => {
          if (data.title) {
            await createTask(data);
          }
        },
      },
    ],
  });

  await alert.present();
};

/**
 * Crea una nueva tarea
 */
const createTask = async (data: any) => {
  try {
    const response = await api.post('/todos', {
      title: data.title,
      description: data.description,
      completed: false,
      userId: currentUser.value?.id || 1,
    });

    tasks.value.unshift({
      ...response.data,
      id: Date.now(), // ID temporal
      description: data.description,
    });

    await showSuccessToast('Tarea creada exitosamente');
  } catch (error) {
    console.error('Error al crear tarea:', error);
    await showErrorToast('Error al crear la tarea');
  }
};

/**
 * Actualiza una tarea
 */
const updateTask = async (task: any) => {
  try {
    await api.patch(`/todos/${task.id}`, {
      completed: task.completed,
    });

    await showSuccessToast('Tarea actualizada');
  } catch (error) {
    console.error('Error al actualizar tarea:', error);
  }
};

/**
 * Edita una tarea
 */
const editTask = async (task: any) => {
  const alert = await alertController.create({
    header: 'Editar Tarea',
    inputs: [
      {
        name: 'title',
        type: 'text',
        placeholder: 'Título',
        value: task.title,
      },
    ],
    buttons: [
      {
        text: 'Cancelar',
        role: 'cancel',
      },
      {
        text: 'Guardar',
        handler: async (data) => {
          if (data.title) {
            task.title = data.title;
            await updateTask(task);
          }
        },
      },
    ],
  });

  await alert.present();
};

/**
 * Elimina una tarea
 */
const deleteTask = async (taskId: number) => {
  const alert = await alertController.create({
    header: 'Confirmar',
    message: '¿Estás seguro de eliminar esta tarea?',
    buttons: [
      {
        text: 'Cancelar',
        role: 'cancel',
      },
      {
        text: 'Eliminar',
        role: 'destructive',
        handler: async () => {
          try {
            await api.delete(`/todos/${taskId}`);
            tasks.value = tasks.value.filter(t => t.id !== taskId);
            await showSuccessToast('Tarea eliminada');
          } catch (error) {
            console.error('Error al eliminar tarea:', error);
          }
        },
      },
    ],
  });

  await alert.present();
};

/**
 * Abre modal para agregar nota
 */
const openAddNoteModal = async () => {
  const alert = await alertController.create({
    header: 'Nueva Nota',
    inputs: [
      {
        name: 'title',
        type: 'text',
        placeholder: 'Título',
      },
      {
        name: 'content',
        type: 'textarea',
        placeholder: 'Contenido',
      },
    ],
    buttons: [
      {
        text: 'Cancelar',
        role: 'cancel',
      },
      {
        text: 'Crear',
        handler: async (data) => {
          if (data.title && data.content) {
            await createNote(data);
          }
        },
      },
    ],
  });

  await alert.present();
};

/**
 * Crea una nueva nota
 */
const createNote = async (data: any) => {
  try {
    const response = await api.post('/posts', {
      title: data.title,
      body: data.content,
      userId: currentUser.value?.id || 1,
    });

    notes.value.unshift({
      id: Date.now(),
      title: data.title,
      content: data.content,
      createdAt: new Date().toISOString(),
    });

    await showSuccessToast('Nota creada exitosamente');
  } catch (error) {
    console.error('Error al crear nota:', error);
    await showErrorToast('Error al crear la nota');
  }
};

/**
 * Edita una nota
 */
const editNote = async (note: any) => {
  const alert = await alertController.create({
    header: 'Editar Nota',
    inputs: [
      {
        name: 'title',
        type: 'text',
        placeholder: 'Título',
        value: note.title,
      },
      {
        name: 'content',
        type: 'textarea',
        placeholder: 'Contenido',
        value: note.content,
      },
    ],
    buttons: [
      {
        text: 'Cancelar',
        role: 'cancel',
      },
      {
        text: 'Guardar',
        handler: async (data) => {
          note.title = data.title;
          note.content = data.content;
          await showSuccessToast('Nota actualizada');
        },
      },
    ],
  });

  await alert.present();
};

/**
 * Elimina una nota
 */
const deleteNote = async (noteId: number) => {
  const alert = await alertController.create({
    header: 'Confirmar',
    message: '¿Estás seguro de eliminar esta nota?',
    buttons: [
      {
        text: 'Cancelar',
        role: 'cancel',
      },
      {
        text: 'Eliminar',
        role: 'destructive',
        handler: async () => {
          try {
            await api.delete(`/posts/${noteId}`);
            notes.value = notes.value.filter(n => n.id !== noteId);
            await showSuccessToast('Nota eliminada');
          } catch (error) {
            console.error('Error al eliminar nota:', error);
          }
        },
      },
    ],
  });

  await alert.present();
};

/**
 * Abre modal para cambiar contraseña
 */
const changePasswordModal = async () => {
  const alert = await alertController.create({
    header: 'Cambiar Contraseña',
    inputs: [
      {
        name: 'oldPassword',
        type: 'password',
        placeholder: 'Contraseña actual',
      },
      {
        name: 'newPassword',
        type: 'password',
        placeholder: 'Nueva contraseña',
      },
      {
        name: 'confirmPassword',
        type: 'password',
        placeholder: 'Confirmar contraseña',
      },
    ],
    buttons: [
      {
        text: 'Cancelar',
        role: 'cancel',
      },
      {
        text: 'Cambiar',
        handler: async (data) => {
          if (data.newPassword !== data.confirmPassword) {
            await showErrorToast('Las contraseñas no coinciden');
            return false;
          }

          const result = await authService.changePassword(
            data.oldPassword,
            data.newPassword
          );

          if (result.success) {
            await showSuccessToast('Contraseña actualizada');
          } else {
            await showErrorToast(result.message || 'Error al cambiar contraseña');
            return false;
          }
        },
      },
    ],
  });

  await alert.present();
};

/**
 * Cierra sesión
 */
const handleLogout = async () => {
  const alert = await alertController.create({
    header: 'Cerrar Sesión',
    message: '¿Estás seguro de que quieres salir?',
    buttons: [
      {
        text: 'Cancelar',
        role: 'cancel',
      },
      {
        text: 'Salir',
        role: 'destructive',
        handler: async () => {
          await authService.logout();
          router.push('/login');
        },
      },
    ],
  });

  await alert.present();
};

/**
 * Formatea una fecha
 */
const formatDate = (date: string | undefined) => {
  if (!date) return 'N/A';
  return new Date(date).toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Muestra toast de éxito
 */
const showSuccessToast = async (message: string) => {
  const toast = await toastController.create({
    message,
    duration: 2000,
    color: 'success',
    position: 'top',
  });
  await toast.present();
};

/**
 * Muestra toast de error
 */
const showErrorToast = async (message: string) => {
  const toast = await toastController.create({
    message,
    duration: 2000,
    color: 'danger',
    position: 'top',
  });
  await toast.present();
};
</script>

<style scoped>
.user-info-card {
  padding: 16px;
}

.user-header {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-avatar {
  width: 60px;
  height: 60px;
}

.user-avatar ion-icon {
  font-size: 60px;
  color: var(--ion-color-primary);
}

ion-segment {
  margin: 16px;
}

.content-section {
  padding: 16px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-header h2 {
  margin: 0;
  font-size: 24px;
  font-weight: bold;
}

.loading-card {
  text-align: center;
  padding: 40px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: var(--ion-color-medium);
}

.empty-state ion-icon {
  font-size: 80px;
  margin-bottom: 20px;
}

.task-card,
.note-card {
  margin-bottom: 12px;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.task-info {
  flex: 1;
}

.task-info h3 {
  margin: 0 0 8px 0;
  font-size: 16px;
}

.task-info h3.completed {
  text-decoration: line-through;
  color: var(--ion-color-medium);
}

.task-info p {
  margin: 0 0 8px 0;
  font-size: 14px;
  color: var(--ion-color-medium);
}

.task-actions,
.note-actions {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.profile-actions {
  margin-top: 20px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  text-align: center;
}

.stat-item h2 {
  margin: 0;
  font-size: 32px;
  color: var(--ion-color-primary);
  font-weight: bold;
}

.stat-item p {
  margin: 4px 0 0 0;
  font-size: 14px;
  color: var(--ion-color-medium);
}
</style>
