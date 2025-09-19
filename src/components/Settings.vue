<template>
  <div class="settings-container">
    <div class="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
      <h1 class="h2">Pengaturan</h1>
    </div>

    <div class="row">
      <!-- Settings Menu -->
      <div class="col-md-3">
        <div class="list-group">
          <a href="#" class="list-group-item list-group-item-action active" @click="activeTab = 'account'">
            <i class="fas fa-user-cog me-2"></i> Akun
          </a>
          <a href="#" class="list-group-item list-group-item-action" @click="activeTab = 'notifications'">
            <i class="fas fa-bell me-2"></i> Notifikasi
          </a>
          <a href="#" class="list-group-item list-group-item-action" @click="activeTab = 'privacy'">
            <i class="fas fa-shield-alt me-2"></i> Privasi & Keamanan
          </a>
          <a href="#" class="list-group-item list-group-item-action" @click="activeTab = 'appearance'">
            <i class="fas fa-palette me-2"></i> Tampilan
          </a>
        </div>
      </div>

      <!-- Settings Content -->
      <div class="col-md-9">
        <!-- Account Settings -->
        <div v-if="activeTab === 'account'" class="card">
          <div class="card-header">
            <h5 class="card-title mb-0">Pengaturan Akun</h5>
          </div>
          <div class="card-body">
            <form>
              <div class="row mb-3">
                <div class="col-md-6">
                  <label class="form-label">Username</label>
                  <input type="text" class="form-control" value="aprasetyo">
                </div>
                <div class="col-md-6">
                  <label class="form-label">Email</label>
                  <input type="email" class="form-control" value="andi.prasetyo@sekolah.sch.id">
                </div>
              </div>
              <div class="mb-3">
                <label class="form-label">Bio</label>
                <textarea class="form-control" rows="3">Guru Matematika dan Ekonomi dengan pengalaman mengajar lebih dari 15 tahun.</textarea>
              </div>
              <div class="mb-3">
                <label class="form-label">Bahasa</label>
                <select class="form-select">
                  <option selected>Bahasa Indonesia</option>
                  <option>English</option>
                </select>
              </div>
              <button type="submit" class="btn btn-primary">Perbarui Profil</button>
            </form>

            <hr class="my-4">

            <h6 class="mb-3">Perbarui Password</h6>
            <form>
              <div class="row mb-3">
                <div class="col-md-4">
                  <label class="form-label">Password Saat Ini</label>
                  <input type="password" class="form-control">
                </div>
                <div class="col-md-4">
                  <label class="form-label">Password Baru</label>
                  <input type="password" class="form-control">
                </div>
                <div class="col-md-4">
                  <label class="form-label">Konfirmasi Password Baru</label>
                  <input type="password" class="form-control">
                </div>
              </div>
              <button type="submit" class="btn btn-primary">Perbarui Password</button>
            </form>
          </div>
        </div>

        <!-- Notification Settings -->
        <div v-if="activeTab === 'notifications'" class="card">
          <div class="card-header">
            <h5 class="card-title mb-0">Pengaturan Notifikasi</h5>
          </div>
          <div class="card-body">
            <h6 class="mb-3">Jenis Notifikasi</h6>
            <div class="form-check form-switch mb-3">
              <input class="form-check-input" type="checkbox" id="emailNotif" checked>
              <label class="form-check-label" for="emailNotif">Email Notifikasi</label>
            </div>
            <div class="form-check form-switch mb-3">
              <input class="form-check-input" type="checkbox" id="pushNotif" checked>
              <label class="form-check-label" for="pushNotif">Push Notifikasi</label>
            </div>
            <div class="form-check form-switch mb-3">
              <input class="form-check-input" type="checkbox" id="smsNotif">
              <label class="form-check-label" for="smsNotif">SMS Notifikasi</label>
            </div>

            <hr class="my-4">

            <h6 class="mb-3">Notifikasi untuk</h6>
            <div class="form-check mb-2">
              <input class="form-check-input" type="checkbox" id="scheduleChange" checked>
              <label class="form-check-label" for="scheduleChange">Perubahan jadwal</label>
            </div>
            <div class="form-check mb-2">
              <input class="form-check-input" type="checkbox" id="newAssignment" checked>
              <label class="form-check-label" for="newAssignment">Tugas baru</label>
            </div>
            <div class="form-check mb-2">
              <input class="form-check-input" type="checkbox" id="meetingReminder" checked>
              <label class="form-check-label" for="meetingReminder">Pengingat rapat</label>
            </div>
            <div class="form-check mb-2">
              <input class="form-check-input" type="checkbox" id="newsUpdate">
              <label class="form-check-label" for="newsUpdate">Pembaruan berita sekolah</label>
            </div>

            <button type="submit" class="btn btn-primary mt-3">Simpan Pengaturan</button>
          </div>
        </div>

        <!-- Privacy & Security Settings -->
        <div v-if="activeTab === 'privacy'" class="card">
          <div class="card-header">
            <h5 class="card-title mb-0">Privasi & Keamanan</h5>
          </div>
          <div class="card-body">
            <h6 class="mb-3">Visibilitas Profil</h6>
            <div class="form-check mb-2">
              <input class="form-check-input" type="radio" name="visibility" id="visibilityPublic" checked>
              <label class="form-check-label" for="visibilityPublic">
                Publik - Semua orang dapat melihat profil saya
              </label>
            </div>
            <div class="form-check mb-2">
              <input class="form-check-input" type="radio" name="visibility" id="visibilityPrivate">
              <label class="form-check-label" for="visibilityPrivate">
                Pribadi - Hanya administrator yang dapat melihat profil saya
              </label>
            </div>

            <hr class="my-4">

            <h6 class="mb-3">Keamanan Akun</h6>
            <div class="form-check form-switch mb-3">
              <input class="form-check-input" type="checkbox" id="twoFactorAuth">
              <label class="form-check-label" for="twoFactorAuth">Autentikasi Dua Faktor</label>
            </div>
            <div class="form-check form-switch mb-3">
              <input class="form-check-input" type="checkbox" id="loginAlerts" checked>
              <label class="form-check-label" for="loginAlerts">Peringatan Login Baru</label>
            </div>

            <hr class="my-4">

            <h6 class="mb-3">Aktivitas Login Terkini</h6>
            <div class="login-activity">
              <div class="activity-item d-flex justify-content-between p-2 mb-2">
                <div>
                  <div class="fw-bold">Chrome pada Windows</div>
                  <small class="text-muted">Jakarta, Indonesia · 13 Nov 2023 08:30</small>
                </div>
                <div class="text-success">Aktif</div>
              </div>
              <div class="activity-item d-flex justify-content-between p-2 mb-2">
                <div>
                  <div class="fw-bold">Safari pada iPhone</div>
                  <small class="text-muted">Jakarta, Indonesia · 12 Nov 2023 19:15</small>
                </div>
                <div class="text-muted">Tidak aktif</div>
              </div>
            </div>

            <button type="submit" class="btn btn-primary mt-3">Simpan Pengaturan</button>
          </div>
        </div>

        <!-- Appearance Settings -->
        <div v-if="activeTab === 'appearance'" class="card">
          <div class="card-header">
            <h5 class="card-title mb-0">Pengaturan Tampilan</h5>
          </div>
          <div class="card-body">
            <h6 class="mb-3">Tema</h6>
            <div class="row mb-4">
              <div class="col-md-4">
                <div class="theme-option card" :class="{ active: theme === 'light' }" @click="theme = 'light'">
                  <div class="card-body text-center">
                    <i class="fas fa-sun fa-2x mb-2"></i>
                    <div>Terang</div>
                  </div>
                </div>
              </div>
              <div class="col-md-4">
                <div class="theme-option card" :class="{ active: theme === 'dark' }" @click="theme = 'dark'">
                  <div class="card-body text-center">
                    <i class="fas fa-moon fa-2x mb-2"></i>
                    <div>Gelap</div>
                  </div>
                </div>
              </div>
              <div class="col-md-4">
                <div class="theme-option card" :class="{ active: theme === 'auto' }" @click="theme = 'auto'">
                  <div class="card-body text-center">
                    <i class="fas fa-desktop fa-2x mb-2"></i>
                    <div>Otomatis</div>
                  </div>
                </div>
              </div>
            </div>

            <h6 class="mb-3">Ukuran Teks</h6>
            <div class="row mb-4">
              <div class="col-md-12">
                <input type="range" class="form-range" min="12" max="18" step="1" v-model="fontSize">
                <div class="d-flex justify-content-between">
                  <small>Kecil</small>
                  <small>Sedang</small>
                  <small>Besar</small>
                </div>
              </div>
            </div>

            <h6 class="mb-3">Warna Tema</h6>
            <div class="row mb-4">
              <div class="col-md-3 col-6 mb-3">
                <div class="color-option" style="background-color: #3498db;" @click="setThemeColor('#3498db')"></div>
              </div>
              <div class="col-md-3 col-6 mb-3">
                <div class="color-option" style="background-color: #2ecc71;" @click="setThemeColor('#2ecc71')"></div>
              </div>
              <div class="col-md-3 col-6 mb-3">
                <div class="color-option" style="background-color: #9b59b6;" @click="setThemeColor('#9b59b6')"></div>
              </div>
              <div class="col-md-3 col-6 mb-3">
                <div class="color-option" style="background-color: #e74c3c;" @click="setThemeColor('#e74c3c')"></div>
              </div>
            </div>

            <button type="submit" class="btn btn-primary">Simpan Pengaturan</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Settings',
  data() {
    return {
      activeTab: 'account',
      theme: 'light',
      fontSize: 16
    }
  },
  methods: {
    setThemeColor(color) {
      document.documentElement.style.setProperty('--accent', color);
    }
  }
}
</script>

<style scoped>
.settings-container {
  padding-top: 20px;
}

.list-group-item {
  border: none;
  border-left: 3px solid transparent;
  border-radius: 0;
  padding: 12px 15px;
}

.list-group-item.active {
  background-color: var(--gray-light);
  color: var(--accent);
  border-left-color: var(--accent);
  font-weight: 600;
}

.list-group-item:not(.active):hover {
  background-color: var(--gray-light);
  border-left-color: var(--light);
}

.theme-option {
  cursor: pointer;
  transition: all 0.3s;
}

.theme-option.active {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px var(--accent);
}

.theme-option:hover {
  transform: translateY(-5px);
}

.color-option {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s;
}

.color-option:hover {
  transform: scale(1.1);
}

.login-activity .activity-item {
  background-color: var(--gray-light);
  border-radius: 8px;
}
</style>