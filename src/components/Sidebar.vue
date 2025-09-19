<template>
  <div class="sidebar col-md-3 col-lg-2 d-md-block bg-white sidebar">
    <div class="position-sticky pt-3">
      <ul class="nav flex-column">
        <li class="nav-item">
          <router-link to="/" class="nav-link" :class="{ active: $route.path === '/' }">
            <i class="fas fa-home"></i>
            Dashboard
          </router-link>
        </li>
        <li class="nav-item">
          <router-link to="/schedule" class="nav-link" :class="{ active: $route.path === '/schedule' }">
            <i class="fas fa-calendar-alt"></i>
            Jadwal Mengajar
          </router-link>
        </li>
        <li class="nav-item">
          <router-link to="/classes" class="nav-link" :class="{ active: $route.path === '/classes' }">
            <i class="fas fa-book-open"></i>
            Kelas & Mata Pelajaran
          </router-link>
        </li>
        <li class="nav-item">
          <router-link to="/profile" class="nav-link" :class="{ active: $route.path === '/profile' }">
            <i class="fas fa-user"></i>
            Profil Guru
          </router-link>
        </li>
        <li class="nav-item">
          <router-link to="/settings" class="nav-link" :class="{ active: $route.path === '/settings' }">
            <i class="fas fa-cog"></i>
            Pengaturan
          </router-link>
        </li>
      </ul>
      
      <div class="mt-5 px-3">
        <h6 class="sidebar-heading d-flex justify-content-between align-items-center px-3 mt-4 mb-1 text-muted text-uppercase">
          <span>Jadwal Hari Ini</span>
        </h6>
        <div class="today-schedule">
          <div v-for="item in todaysSchedule" :key="item.id" class="schedule-today-item mb-2 p-2">
            <div class="d-flex justify-content-between">
              <span class="fw-bold">{{ item.time }}</span>
              <span class="badge bg-primary rounded-pill">{{ item.class }}</span>
            </div>
            <div class="subject">{{ item.subject }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Sidebar',
  data() {
    return {
      todaysSchedule: [
        { id: 1, time: '08:00 - 09:30', class: 'X IPA 1', subject: 'Matematika' },
        { id: 2, time: '10:00 - 11:30', class: 'XII IPS 2', subject: 'Ekonomi' },
        { id: 3, time: '13:00 - 14:30', class: 'XI IPA 3', subject: 'Matematika' }
      ]
    }
  }
}
</script>

<style scoped>
.sidebar {
  min-height: calc(100vh - 56px);
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.1);
  padding-top: 20px;
}

.nav-link {
  color: var(--text-dark);
  border-left: 3px solid transparent;
  padding: 12px 20px;
  margin: 4px 0;
  border-radius: 0 8px 8px 0;
}

.nav-link:hover, .nav-link.active {
  background-color: var(--gray-light);
  border-left: 3px solid var(--accent);
  color: var(--accent);
}

.nav-link i {
  width: 24px;
  text-align: center;
  margin-right: 10px;
}

.schedule-today-item {
  background-color: var(--gray-light);
  border-radius: 8px;
  font-size: 0.85rem;
}

.subject {
  color: var(--text-light);
  font-size: 0.8rem;
}
</style>