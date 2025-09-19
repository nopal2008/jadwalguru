<template>
  <div class="classes-container">
    <div class="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
      <h1 class="h2">Kelas & Mata Pelajaran</h1>
      <div class="btn-toolbar mb-2 mb-md-0">
        <button type="button" class="btn btn-sm btn-primary">
          <i class="fas fa-plus"></i> Tambah Kelas
        </button>
      </div>
    </div>

    <div class="row">
      <div class="col-md-8">
        <div class="card">
          <div class="card-header">
            <h5 class="card-title mb-0">Daftar Kelas</h5>
          </div>
          <div class="card-body">
            <div class="table-responsive">
              <table class="table table-hover">
                <thead>
                  <tr>
                    <th>Kelas</th>
                    <th>Jumlah Siswa</th>
                    <th>Mata Pelajaran</th>
                    <th>Jadwal</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="classItem in classes" :key="classItem.id">
                    <td>
                      <div class="d-flex align-items-center">
                        <div class="class-icon me-3">
                          <i class="fas fa-users"></i>
                        </div>
                        <div>
                          <div class="fw-bold">{{ classItem.name }}</div>
                          <small class="text-muted">{{ classItem.level }}</small>
                        </div>
                      </div>
                    </td>
                    <td>{{ classItem.students }} siswa</td>
                    <td>
                      <span class="badge bg-primary me-1" v-for="subject in classItem.subjects" :key="subject">{{ subject }}</span>
                    </td>
                    <td>{{ classItem.schedule }}</td>
                    <td>
                      <button class="btn btn-sm btn-outline-primary me-1"><i class="fas fa-edit"></i></button>
                      <button class="btn btn-sm btn-outline-danger"><i class="fas fa-trash"></i></button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- Subjects Panel -->
      <div class="col-md-4">
        <div class="card">
          <div class="card-header">
            <h5 class="card-title mb-0">Mata Pelajaran</h5>
          </div>
          <div class="card-body">
            <div class="subjects-list">
              <div v-for="subject in subjects" :key="subject.id" class="subject-item d-flex justify-content-between align-items-center p-2 mb-2">
                <div class="d-flex align-items-center">
                  <div class="subject-color me-2" :style="{ backgroundColor: subject.color }"></div>
                  <div>
                    <div class="fw-bold">{{ subject.name }}</div>
                    <small class="text-muted">{{ subject.classes }} kelas</small>
                  </div>
                </div>
                <div class="dropdown">
                  <button class="btn btn-sm" type="button" data-bs-toggle="dropdown">
                    <i class="fas fa-ellipsis-v"></i>
                  </button>
                  <ul class="dropdown-menu dropdown-menu-end">
                    <li><a class="dropdown-item" href="#"><i class="fas fa-edit me-2"></i>Edit</a></li>
                    <li><a class="dropdown-item" href="#"><i class="fas fa-trash me-2"></i>Hapus</a></li>
                  </ul>
                </div>
              </div>
            </div>
            <button class="btn btn-outline-primary w-100 mt-3">
              <i class="fas fa-plus"></i> Tambah Mata Pelajaran
            </button>
          </div>
        </div>

        <!-- Class Statistics -->
        <div class="card mt-4">
          <div class="card-header">
            <h5 class="card-title mb-0">Statistik Kelas</h5>
          </div>
          <div class="card-body">
            <div class="stats-item d-flex justify-content-between mb-3">
              <div>Total Kelas</div>
              <div class="fw-bold">12</div>
            </div>
            <div class="stats-item d-flex justify-content-between mb-3">
              <div>Kelas IPA</div>
              <div class="fw-bold">8</div>
            </div>
            <div class="stats-item d-flex justify-content-between mb-3">
              <div>Kelas IPS</div>
              <div class="fw-bold">4</div>
            </div>
            <div class="stats-item d-flex justify-content-between">
              <div>Rata-rata Siswa per Kelas</div>
              <div class="fw-bold">32</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Classes',
  data() {
    return {
      classes: [
        { id: 1, name: 'X IPA 1', level: 'Kelas 10', students: 32, subjects: ['Matematika', 'Fisika'], schedule: 'Senin, Rabu' },
        { id: 2, name: 'X IPA 2', level: 'Kelas 10', students: 30, subjects: ['Matematika'], schedule: 'Selasa, Kamis' },
        { id: 3, name: 'XI IPA 1', level: 'Kelas 11', students: 28, subjects: ['Matematika'], schedule: 'Senin, Jumat' },
        { id: 4, name: 'XI IPA 2', level: 'Kelas 11', students: 35, subjects: ['Matematika', 'Kimia'], schedule: 'Rabu, Kamis' },
        { id: 5, name: 'XII IPA 1', level: 'Kelas 12', students: 33, subjects: ['Matematika'], schedule: 'Selasa, Jumat' },
        { id: 6, name: 'X IPS 1', level: 'Kelas 10', students: 29, subjects: ['Ekonomi'], schedule: 'Senin, Kamis' },
        { id: 7, name: 'XI IPS 1', level: 'Kelas 11', students: 31, subjects: ['Ekonomi', 'Sejarah'], schedule: 'Rabu, Jumat' },
        { id: 8, name: 'XII IPS 1', level: 'Kelas 12', students: 27, subjects: ['Ekonomi'], schedule: 'Selasa, Kamis' }
      ],
      subjects: [
        { id: 1, name: 'Matematika', classes: 6, color: '#3498db' },
        { id: 2, name: 'Ekonomi', classes: 4, color: '#2ecc71' },
        { id: 3, name: 'Sejarah', classes: 2, color: '#e74c3c' },
        { id: 4, name: 'Fisika', classes: 1, color: '#9b59b6' },
        { id: 5, name: 'Kimia', classes: 1, color: '#f1c40f' }
      ]
    }
  }
}
</script>

<style scoped>
.classes-container {
  padding-top: 20px;
}

.class-icon {
  width: 40px;
  height: 40px;
  background-color: var(--light);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
}

.subject-color {
  width: 16px;
  height: 16px;
  border-radius: 50%;
}

.subject-item {
  background-color: var(--gray-light);
  border-radius: 8px;
}

.stats-item {
  padding-bottom: 10px;
  border-bottom: 1px solid var(--light);
}

.stats-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}
</style>