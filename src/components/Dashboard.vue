<template>
  <div class="dashboard-container">
    <div class="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
      <h1 class="h2">Dashboard</h1>
      <div class="btn-toolbar mb-2 mb-md-0">
        <div class="btn-group me-2">
          <button type="button" class="btn btn-sm btn-outline-secondary">Hari ini</button>
          <button type="button" class="btn btn-sm btn-outline-secondary">Minggu ini</button>
        </div>
        <button type="button" class="btn btn-sm btn-primary">
          <i class="fas fa-download"></i> Export
        </button>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="row mb-4">
      <div class="col-md-3">
        <div class="card stats-card">
          <div class="card-body">
            <div class="number">{{ stats.totalClasses }}</div>
            <div class="label">Total Kelas</div>
            <div class="icon">
              <i class="fas fa-book-open"></i>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card stats-card">
          <div class="card-body">
            <div class="number">{{ stats.totalHours }}</div>
            <div class="label">Jam Mengajar/Minggu</div>
            <div class="icon">
              <i class="fas fa-clock"></i>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card stats-card">
          <div class="card-body">
            <div class="number">{{ stats.upcomingClasses }}</div>
            <div class="label">Kelas Hari Ini</div>
            <div class="icon">
              <i class="fas fa-calendar-day"></i>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card stats-card">
          <div class="card-body">
            <div class="number">{{ stats.subjects }}</div>
            <div class="label">Mata Pelajaran</div>
            <div class="icon">
              <i class="fas fa-graduation-cap"></i>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Schedule and Calendar -->
    <div class="row">
      <div class="col-md-8">
        <div class="card">
          <div class="card-header">
            <h5 class="card-title mb-0">Jadwal Minggu Ini</h5>
          </div>
          <div class="card-body">
            <div class="schedule-table">
              <table class="table table-hover">
                <thead>
                  <tr>
                    <th>Hari</th>
                    <th>Waktu</th>
                    <th>Kelas</th>
                    <th>Mata Pelajaran</th>
                    <th>Ruangan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="item in weeklySchedule" :key="item.id">
                    <td>{{ item.day }}</td>
                    <td>{{ item.time }}</td>
                    <td><span class="badge bg-primary">{{ item.class }}</span></td>
                    <td>{{ item.subject }}</td>
                    <td>{{ item.room }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card">
          <div class="card-header">
            <h5 class="card-title mb-0">Kalender Akademik</h5>
          </div>
          <div class="card-body">
            <div class="calendar-events">
              <div v-for="event in academicCalendar" :key="event.id" class="event-item p-2 mb-2">
                <div class="d-flex justify-content-between">
                  <span class="fw-bold">{{ event.date }}</span>
                  <span class="badge" :class="'bg-' + event.type">{{ event.type }}</span>
                </div>
                <div class="event-title">{{ event.title }}</div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="card mt-4">
          <div class="card-header">
            <h5 class="card-title mb-0">Mata Pelajaran</h5>
          </div>
          <div class="card-body">
            <div class="subjects-list">
              <div v-for="subject in subjects" :key="subject.id" class="subject-item d-flex align-items-center p-2 mb-2">
                <div class="subject-color" :style="{ backgroundColor: subject.color }"></div>
                <div class="ms-2">
                  <div class="fw-bold">{{ subject.name }}</div>
                  <small class="text-muted">{{ subject.classes }} kelas</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Dashboard',
  data() {
    return {
      stats: {
        totalClasses: 12,
        totalHours: 24,
        upcomingClasses: 3,
        subjects: 4
      },
      weeklySchedule: [
        { id: 1, day: 'Senin', time: '08:00 - 09:30', class: 'X IPA 1', subject: 'Matematika', room: 'Ruang 301' },
        { id: 2, day: 'Senin', time: '10:00 - 11:30', class: 'XII IPS 2', subject: 'Ekonomi', room: 'Ruang 205' },
        { id: 3, day: 'Selasa', time: '08:00 - 09:30', class: 'XI IPA 3', subject: 'Matematika', room: 'Ruang 402' },
        { id: 4, day: 'Selasa', time: '13:00 - 14:30', class: 'X IPS 1', subject: 'Ekonomi', room: 'Ruang 105' },
        { id: 5, day: 'Rabu', time: '10:00 - 11:30', class: 'XII IPA 2', subject: 'Matematika', room: 'Lab. Komputer' }
      ],
      academicCalendar: [
        { id: 1, date: '15 Nov 2023', title: 'UTS Semester Ganjil', type: 'warning' },
        { id: 2, date: '20 Dec 2023', title: 'Libur Semester', type: 'info' },
        { id: 3, date: '15 Jan 2024', title: 'Mulai Semester Genap', type: 'success' }
      ],
      subjects: [
        { id: 1, name: 'Matematika', classes: 6, color: '#3498db' },
        { id: 2, name: 'Ekonomi', classes: 4, color: '#2ecc71' },
        { id: 3, name: 'Sejarah', classes: 2, color: '#e74c3c' }
      ]
    }
  }
}
</script>

<style scoped>
.dashboard-container {
  padding-top: 20px;
}

.stats-card {
  text-align: center;
  padding: 20px;
  transition: transform 0.3s;
}

.stats-card:hover {
  transform: translateY(-5px);
}

.stats-card .number {
  font-size: 2rem;
  font-weight: 700;
  color: var(--accent);
}

.stats-card .label {
  color: var(--text-light);
  font-size: 0.9rem;
}

.stats-card .icon {
  position: absolute;
  top: 15px;
  right: 15px;
  font-size: 1.5rem;
  color: rgba(52, 152, 219, 0.2);
}

.schedule-table {
  font-size: 0.9rem;
}

.event-item {
  background-color: var(--gray-light);
  border-radius: 8px;
}

.event-title {
  font-size: 0.9rem;
}

.subject-color {
  width: 20px;
  height: 20px;
  border-radius: 50%;
}

.subject-item {
  background-color: var(--gray-light);
  border-radius: 8px;
}
</style>