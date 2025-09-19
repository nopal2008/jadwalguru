<template>
  <div class="profile-container">
    <div class="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
      <h1 class="h2">Profil Guru</h1>
      <div class="btn-toolbar mb-2 mb-md-0">
        <button type="button" class="btn btn-sm btn-primary">
          <i class="fas fa-download"></i> Export CV
        </button>
      </div>
    </div>

    <div class="row">
      <!-- Profile Card -->
      <div class="col-md-4">
        <div class="card">
          <div class="card-body text-center">
            <div class="profile-img mb-3">
              <img src="https://i.pinimg.com/736x/a7/2d/40/a72d405feb0f0000aa0a394a16caff0e.jpg" class="rounded-circle" alt="Profile Image">
            </div>
            <h4>Mohammad Mujiburrahman</h4>
            <p class="text-muted">Guru Matematika & Ekonomi</p>
            <div class="d-flex justify-content-center mb-3">
              <span class="badge bg-primary me-1">Matematika</span>
              <span class="badge bg-success me-1">Ekonomi</span>
              <span class="badge bg-info">Sejarah</span>
            </div>
            <p class="text-muted"><i class="fas fa-envelope me-2"></i>andi.prasetyo@sekolah.sch.id</p>
            <p class="text-muted"><i class="fas fa-phone me-2"></i>+62 812 3456 7890</p>
            <button class="btn btn-outline-primary w-100"><i class="fas fa-edit me-2"></i>Edit Profil</button>
          </div>
        </div>

        <!-- Quick Stats -->
        <div class="card mt-4">
          <div class="card-header">
            <h5 class="card-title mb-0">Statistik Mengajar</h5>
          </div>
          <div class="card-body">
            <div class="stats-item d-flex justify-content-between mb-3">
              <div><i class="fas fa-clock me-2 text-primary"></i>Total Jam Mengajar</div>
              <div class="fw-bold">24 jam/minggu</div>
            </div>
            <div class="stats-item d-flex justify-content-between mb-3">
              <div><i class="fas fa-book me-2 text-success"></i>Mata Pelajaran</div>
              <div class="fw-bold">3</div>
            </div>
            <div class="stats-item d-flex justify-content-between mb-3">
              <div><i class="fas fa-users me-2 text-info"></i>Total Kelas</div>
              <div class="fw-bold">12</div>
            </div>
            <div class="stats-item d-flex justify-content-between">
              <div><i class="fas fa-user-graduate me-2 text-warning"></i>Total Siswa</div>
              <div class="fw-bold">348</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Profile Details -->
      <div class="col-md-8">
        <div class="card">
          <div class="card-header">
            <ul class="nav nav-tabs card-header-tabs">
              <li class="nav-item">
                <a class="nav-link active" href="#">Informasi Pribadi</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#">Pendidikan</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#">Pengalaman</a>
              </li>
            </ul>
          </div>
          <div class="card-body">
            <form>
              <div class="row mb-3">
                <div class="col-md-6">
                  <label class="form-label">Nama Lengkap</label>
                  <input type="text" class="form-control" value="Andi Prasetyo">
                </div>
                <div class="col-md-6">
                  <label class="form-label">Gelar</label>
                  <input type="text" class="form-control" value="M.Pd">
                </div>
              </div>
              <div class="row mb-3">
                <div class="col-md-6">
                  <label class="form-label">Tempat Lahir</label>
                  <input type="text" class="form-control" value="Jakarta">
                </div>
                <div class="col-md-6">
                  <label class="form-label">Tanggal Lahir</label>
                  <input type="date" class="form-control" value="1980-05-15">
                </div>
              </div>
              <div class="row mb-3">
                <div class="col-md-6">
                  <label class="form-label">Email</label>
                  <input type="email" class="form-control" value="andi.prasetyo@sekolah.sch.id">
                </div>
                <div class="col-md-6">
                  <label class="form-label">Telepon</label>
                  <input type="tel" class="form-control" value="+6281234567890">
                </div>
              </div>
              <div class="mb-3">
                <label class="form-label">Alamat</label>
                <textarea class="form-control" rows="3">Jl. Pendidikan No. 123, Jakarta Selatan</textarea>
              </div>
              <div class="row mb-3">
                <div class="col-md-6">
                  <label class="form-label">Status Kepegawaian</label>
                  <select class="form-select">
                    <option selected>PNS</option>
                    <option>Honorer</option>
                    <option>Guru Tetap Yayasan</option>
                  </select>
                </div>
                <div class="col-md-6">
                  <label class="form-label">Tanggal Mulai Bekerja</label>
                  <input type="date" class="form-control" value="2005-07-01">
                </div>
              </div>
              <button type="submit" class="btn btn-primary">Simpan Perubahan</button>
            </form>
          </div>
        </div>

        <!-- Schedule Summary -->
        <div class="card mt-4">
          <div class="card-header">
            <h5 class="card-title mb-0">Ringkasan Jadwal</h5>
          </div>
          <div class="card-body">
            <div class="row">
              <div class="col-md-6">
                <h6>Mata Pelajaran yang Diampu</h6>
                <ul class="list-group">
                  <li class="list-group-item d-flex justify-content-between align-items-center">
                    Matematika
                    <span class="badge bg-primary rounded-pill">6 kelas</span>
                  </li>
                  <li class="list-group-item d-flex justify-content-between align-items-center">
                    Ekonomi
                    <span class="badge bg-primary rounded-pill">4 kelas</span>
                  </li>
                  <li class="list-group-item d-flex justify-content-between align-items-center">
                    Sejarah
                    <span class="badge bg-primary rounded-pill">2 kelas</span>
                  </li>
                </ul>
              </div>
              <div class="col-md-6">
                <h6>Distribusi Jam Mengajar</h6>
                <canvas id="teachingHoursChart" width="100" height="100"></canvas>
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
  name: 'Profile',
  mounted() {
    // In a real application, we would initialize a chart here
    console.log('Profile component mounted');
  }
}
</script>

<style scoped>
.profile-container {
  padding-top: 20px;
}

.profile-img img {
  width: 150px;
  height: 150px;
  object-fit: cover;
}

.stats-item {
  padding-bottom: 10px;
  border-bottom: 1px solid var(--light);
}

.stats-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.nav-tabs .nav-link {
  border: none;
  border-bottom: 3px solid transparent;
  color: var(--text-dark);
  padding: 10px 15px;
}

.nav-tabs .nav-link.active {
  border-bottom: 3px solid var(--accent);
  color: var(--accent);
  font-weight: 600;
  background: transparent;
}
</style>