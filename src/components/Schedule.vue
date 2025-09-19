<template>
  <div class="schedule-container">
    <div class="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
      <h1 class="h2">Jadwal Mengajar</h1>
      <div class="btn-toolbar mb-2 mb-md-0">
        <div class="btn-group me-2">
          <button type="button" class="btn btn-sm" :class="[view === 'day' ? 'btn-primary' : 'btn-outline-secondary']" @click="view = 'day'">Harian</button>
          <button type="button" class="btn btn-sm" :class="[view === 'week' ? 'btn-primary' : 'btn-outline-secondary']" @click="view = 'week'">Mingguan</button>
          <button type="button" class="btn btn-sm" :class="[view === 'month' ? 'btn-primary' : 'btn-outline-secondary']" @click="view = 'month'">Bulanan</button>
        </div>
        <button type="button" class="btn btn-sm btn-outline-secondary dropdown-toggle">
          <i class="fas fa-calendar"></i> 
          {{ currentPeriod }}
        </button>
      </div>
    </div>

    <!-- Filter Options -->
    <div class="row mb-4">
      <div class="col-md-3">
        <div class="form-group">
          <label class="form-label">Mata Pelajaran</label>
          <select class="form-select" v-model="filters.subject">
            <option value="">Semua Mata Pelajaran</option>
            <option v-for="subject in subjectOptions" :value="subject">{{ subject }}</option>
          </select>
        </div>
      </div>
      <div class="col-md-3">
        <div class="form-group">
          <label class="form-label">Kelas</label>
          <select class="form-select" v-model="filters.class">
            <option value="">Semua Kelas</option>
            <option v-for="classOption in classOptions" :value="classOption">{{ classOption }}</option>
          </select>
        </div>
      </div>
      <div class="col-md-3">
        <div class="form-group">
          <label class="form-label">Hari</label>
          <select class="form-select" v-model="filters.day">
            <option value="">Semua Hari</option>
            <option v-for="day in dayOptions" :value="day">{{ day }}</option>
          </select>
        </div>
      </div>
      <div class="col-md-3">
        <div class="form-group">
          <label class="form-label">&nbsp;</label>
          <button class="btn btn-outline-secondary w-100" @click="resetFilters">
            <i class="fas fa-refresh"></i> Reset Filter
          </button>
        </div>
      </div>
    </div>

    <!-- Schedule View -->
    <div class="card">
      <div class="card-header">
        <h5 class="card-title mb-0">Jadwal Mengajar</h5>
      </div>
      <div class="card-body">
        <!-- Weekly View -->
        <div v-if="view === 'week'" class="weekly-view">
          <div class="table-responsive">
            <table class="table table-bordered">
              <thead>
                <tr>
                  <th class="time-column">Waktu</th>
                  <th v-for="day in days" :key="day">{{ day }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="timeSlot in timeSlots" :key="timeSlot">
                  <td class="time-slot">{{ timeSlot }}</td>
                  <td v-for="day in days" :key="day">
                    <div v-for="item in filteredSchedule.filter(s => s.day === day && s.time === timeSlot)" :key="item.id" class="schedule-item" :class="item.subject.toLowerCase()">
                      <div class="fw-bold">{{ item.subject }}</div>
                      <div class="class-name">{{ item.class }}</div>
                      <div class="room">{{ item.room }}</div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Daily View -->
        <div v-if="view === 'day'" class="daily-view">
          <div class="d-flex justify-content-between mb-3">
            <h4>Senin, 13 November 2023</h4>
            <div>
              <button class="btn btn-sm btn-outline-secondary me-1"><i class="fas fa-chevron-left"></i></button>
              <button class="btn btn-sm btn-outline-secondary"><i class="fas fa-chevron-right"></i></button>
            </div>
          </div>
          <div class="daily-schedule">
            <div v-for="item in dailySchedule" :key="item.id" class="daily-item p-3 mb-3">
              <div class="row align-items-center">
                <div class="col-md-2">
                  <div class="time-badge">{{ item.time }}</div>
                </div>
                <div class="col-md-3">
                  <span class="badge bg-primary">{{ item.class }}</span>
                </div>
                <div class="col-md-4">
                  <h6 class="mb-0">{{ item.subject }}</h6>
                  <small class="text-muted">{{ item.room }}</small>
                </div>
                <div class="col-md-3 text-end">
                  <button class="btn btn-sm btn-outline-primary me-1"><i class="fas fa-edit"></i></button>
                  <button class="btn btn-sm btn-outline-danger"><i class="fas fa-trash"></i></button>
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
  name: 'Schedule',
  data() {
    return {
      view: 'week',
      currentPeriod: '13-19 Nov 2023',
      filters: {
        subject: '',
        class: '',
        day: ''
      },
      days: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'],
      timeSlots: ['08:00-09:30', '10:00-11:30', '13:00-14:30', '15:00-16:30'],
      schedule: [
        { id: 1, day: 'Senin', time: '08:00-09:30', class: 'X IPA 1', subject: 'Matematika', room: 'Ruang 301' },
        { id: 2, day: 'Senin', time: '10:00-11:30', class: 'XII IPS 2', subject: 'Ekonomi', room: 'Ruang 205' },
        { id: 3, day: 'Selasa', time: '08:00-09:30', class: 'XI IPA 3', subject: 'Matematika', room: 'Ruang 402' },
        { id: 4, day: 'Selasa', time: '13:00-14:30', class: 'X IPS 1', subject: 'Ekonomi', room: 'Ruang 105' },
        { id: 5, day: 'Rabu', time: '10:00-11:30', class: 'XII IPA 2', subject: 'Matematika', room: 'Lab. Komputer' },
        { id: 6, day: 'Rabu', time: '13:00-14:30', class: 'XI IPS 1', subject: 'Sejarah', room: 'Ruang 203' },
        { id: 7, day: 'Kamis', time: '08:00-09:30', class: 'X IPA 2', subject: 'Matematika', room: 'Ruang 302' },
        { id: 8, day: 'Kamis', time: '10:00-11:30', class: 'XII IPS 1', subject: 'Ekonomi', room: 'Ruang 204' },
        { id: 9, day: 'Jumat', time: '08:00-09:30', class: 'XI IPA 1', subject: 'Matematika', room: 'Ruang 401' }
      ],
      dailySchedule: [
        { id: 1, time: '08:00 - 09:30', class: 'X IPA 1', subject: 'Matematika', room: 'Ruang 301' },
        { id: 2, time: '10:00 - 11:30', class: 'XII IPS 2', subject: 'Ekonomi', room: 'Ruang 205' },
        { id: 3, time: '13:00 - 14:30', class: 'XI IPA 3', subject: 'Matematika', room: 'Ruang 402' }
      ],
      subjectOptions: ['Matematika', 'Ekonomi', 'Sejarah'],
      classOptions: ['X IPA 1', 'X IPA 2', 'XI IPA 1', 'XI IPA 3', 'XII IPA 2', 'X IPS 1', 'XI IPS 1', 'XII IPS 1', 'XII IPS 2'],
      dayOptions: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
    }
  },
  computed: {
    filteredSchedule() {
      return this.schedule.filter(item => {
        return (
          (this.filters.subject === '' || item.subject === this.filters.subject) &&
          (this.filters.class === '' || item.class === this.filters.class) &&
          (this.filters.day === '' || item.day === this.filters.day)
        )
      })
    }
  },
  methods: {
    resetFilters() {
      this.filters = {
        subject: '',
        class: '',
        day: ''
      }
    }
  }
}
</script>

<style scoped>
.schedule-container {
  padding-top: 20px;
}

.time-slot {
  background-color: var(--light);
  font-weight: 500;
  width: 120px;
}

.schedule-item {
  padding: 10px;
  margin-bottom: 5px;
  border-radius: 6px;
  background-color: white;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
  border-left: 4px solid var(--accent);
}

.schedule-item.matematika {
  border-left-color: #3498db;
}

.schedule-item.ekonomi {
  border-left-color: #2ecc71;
}

.schedule-item.sejarah {
  border-left-color: #e74c3c;
}

.class-name {
  font-size: 0.85rem;
  font-weight: 500;
}

.room {
  font-size: 0.8rem;
  color: var(--text-light);
}

.daily-item {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
  border-left: 4px solid var(--accent);
}

.time-badge {
  background-color: var(--light);
  padding: 5px 10px;
  border-radius: 20px;
  font-weight: 500;
  text-align: center;
}
</style>