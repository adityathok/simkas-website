<script setup lang="ts">
useSeoMeta({
  title: 'SIMKAS Ideya - Sistem Informasi Manajemen dan Keuangan Sekolah',
  description: 'Solusi terpadu untuk manajemen dan keuangan sekolah yang modern, efisien, dan mudah digunakan',
  ogTitle: 'SIMKAS Ideya',
  ogDescription: 'Solusi terpadu untuk manajemen dan keuangan sekolah yang modern, efisien, dan mudah digunakan'
})
</script>

<template>
  <div>
    <UPageHero
      title="SIMKAS Ideya"
      description="Sistem Informasi Manajemen dan Keuangan Sekolah yang modern, efisien, dan terintegrasi untuk mendukung operasional pendidikan yang lebih baik."
      :links="[
        { label: 'Mulai Gratis', to: '/register', color: 'primary' },
        { label: 'Demo', to: '/demo', color: 'neutral', variant: 'outline' }
      ]"
    >
      <template #top>
        <HeroBackground />
      </template>

      <template #title>
        <span class="text-primary">SIMKAS</span> Ideya
      </template>
    </UPageHero>

    <UPageSection
      title="Manajemen Sekolah Terpadu"
      description="Kelola semua aspek sekolah Anda dalam satu platform yang mudah digunakan dan efisien."
      orientation="horizontal"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-4">
          <h3 class="text-lg font-semibold">Fitur Manajemen</h3>
          <ul class="space-y-2">
            <li class="flex items-center gap-2">
              <UIcon name="i-lucide-check-circle" class="text-primary" />
              <span>Data Siswa dan Guru</span>
            </li>
            <li class="flex items-center gap-2">
              <UIcon name="i-lucide-check-circle" class="text-primary" />
              <span>Jadwal Pelajaran</span>
            </li>
            <li class="flex items-center gap-2">
              <UIcon name="i-lucide-check-circle" class="text-primary" />
              <span>Nilai dan Rapor</span>
            </li>
            <li class="flex items-center gap-2">
              <UIcon name="i-lucide-check-circle" class="text-primary" />
              <span>Kehadiran Siswa</span>
            </li>
          </ul>
        </div>
        <div class="space-y-4">
          <h3 class="text-lg font-semibold">Fitur Keuangan</h3>
          <ul class="space-y-2">
            <li class="flex items-center gap-2">
              <UIcon name="i-lucide-check-circle" class="text-primary" />
              <span>Manajemen SPP</span>
            </li>
            <li class="flex items-center gap-2">
              <UIcon name="i-lucide-check-circle" class="text-primary" />
              <span>Pembayaran Lainnya</span>
            </li>
            <li class="flex items-center gap-2">
              <UIcon name="i-lucide-check-circle" class="text-primary" />
              <span>Laporan Keuangan</span>
            </li>
            <li class="flex items-center gap-2">
              <UIcon name="i-lucide-check-circle" class="text-primary" />
              <span>Pengeluaran Sekolah</span>
            </li>
          </ul>
        </div>
      </div>
    </UPageSection>

    <UPageSection
      title="Fitur Unggulan"
      description="SIMKAS Ideya menyediakan berbagai fitur unggulan untuk membantu manajemen sekolah Anda."
    >
      <UPageGrid>
        <UPageCard
          title="Dashboard Analitik"
          description="Pantau performa sekolah secara real-time dengan dashboard yang informatif dan mudah dipahami."
          icon="i-lucide-bar-chart-3"
        />
        <UPageCard
          title="Komunikasi Terpadu"
          description="Fasilitas komunikasi antara sekolah, siswa, dan orang tua melalui notifikasi dan pesan terintegrasi."
          icon="i-lucide-message-square"
        />
        <UPageCard
          title="Laporan Otomatis"
          description="Hasilkan laporan akademik dan keuangan secara otomatis dengan format yang dapat disesuaikan."
          icon="i-lucide-file-text"
        />
        <UPageCard
          title="Keamanan Data"
          description="Lindungi data sekolah Anda dengan enkripsi tingkat enterprise dan backup otomatis."
          icon="i-lucide-shield-check"
        />
        <UPageCard
          title="Akses Mobile"
          description="Akses data sekolah dari mana saja melalui aplikasi mobile yang responsif dan user-friendly."
          icon="i-lucide-smartphone"
        />
        <UPageCard
          title="Integrasi Pembayaran"
          description="Terintegrasi dengan berbagai metode pembayaran digital untuk kemudahan transaksi."
          icon="i-lucide-credit-card"
        />
      </UPageGrid>
    </UPageSection>

    <UPageSection
      id="testimonials"
      headline="Testimoni"
      title="Apa Kata Mereka"
      description="Dengarkan pengalaman sekolah-sekolah yang telah menggunakan SIMKAS Ideya."
    >
      <UPageColumns class="xl:columns-3">
        <UPageCard
          variant="subtle"
          description="SIMKAS Ideya telah membantu sekolah kami mengelola administrasi dengan lebih efisien. Proses pembayaran SPP menjadi lebih mudah dan terlacak dengan baik."
          :ui="{ description: 'before:content-[open-quote] after:content-[close-quote]' }"
        >
          <template #footer>
            <UUser
              name="Drs. Ahmad Wijaya"
              description="Kepala Sekolah SMA Negeri 1 Jakarta"
              :avatar="{ src: 'https://picsum.photos/seed/user1/200/200.jpg' }"
              size="lg"
            />
          </template>
        </UPageCard>
        <UPageCard
          variant="subtle"
          description="Sebagai bendahara, saya sangat terbantu dengan fitur laporan keuangan otomatis. Semua transaksi tercatat dengan rapi dan mudah untuk diaudit."
          :ui="{ description: 'before:content-[open-quote] after:content-[close-quote]' }"
        >
          <template #footer>
            <UUser
              name="Siti Nurhaliza"
              description="Bendahara SMP Islam Al-Azhar"
              :avatar="{ src: 'https://picsum.photos/seed/user2/200/200.jpg' }"
              size="lg"
            />
          </template>
        </UPageCard>
        <UPageCard
          variant="subtle"
          description="Orang tua siswa sangat senang dengan sistem pembayaran online yang mudah digunakan. Komunikasi antara sekolah dan orang tua juga menjadi lebih baik."
          :ui="{ description: 'before:content-[open-quote] after:content-[close-quote]' }"
        >
          <template #footer>
            <UUser
              name="Budi Santoso"
              description="Wakil Kepala Sekolah SD Harapan Bangsa"
              :avatar="{ src: 'https://picsum.photos/seed/user3/200/200.jpg' }"
              size="lg"
            />
          </template>
        </UPageCard>
      </UPageColumns>
    </UPageSection>

    <USeparator />

    <UPageCTA
      title="Siap Meningkatkan Efisiensi Manajemen Sekolah Anda?"
      description="Bergabunglah dengan ratusan sekolah yang telah mempercayai SIMKAS Ideya untuk mengelola operasional mereka."
      :links="[
        { label: 'Coba Gratis', to: '/register', color: 'primary' },
        { label: 'Hubungi Kami', to: '/contact', color: 'neutral', variant: 'outline' }
      ]"
      variant="naked"
      class="overflow-hidden"
    >
      <LazyStarsBg />
    </UPageCTA>
  </div>
</template>
