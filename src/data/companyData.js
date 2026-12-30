export const companyData = {
  brand: {
    shortName: "MIS",
    fullName: "PT. Mitra Informatika Solusi",
    tagline: "Hardware • Software • Services",
    logoSrc: "${import.meta.env.BASE_URL}/images/LogoPT.png", // contoh: "/images/logo-mis.png"
  },

  hero: {
    //eyebrow: "System Integrator & IT Consultant",
    title: "Solusi Teknologi Informasi Terintegrasi untuk Enterprise",
    subtitle:
      "Menyediakan konsultasi TI, penyediaan perangkat keras & perangkat lunak, perancangan arsitektur sistem, serta pemeliharaan berkelanjutan.",
    ctaPrimary: "Konsultasi Sekarang",
    ctaSecondary: "Jelajahi Layanan",
    pillars: [
      { label: "Fokus Utama", value: "System Integrator" },
      { label: "Cakupan", value: "Hardware & Software" },
      { label: "Pendekatan", value: "Enterprise Architecture" },
    ],
    image: {
      src: "${import.meta.env.BASE_URL}/images/Hero.jpeg", // contoh: "/images/hero-enterprise.png"
      label:
        "Hero Visual — Data Center & Network Topology (Light/Navy Enterprise)",
      ratio: "aspect-[16/10]",
    },
  },

  about: {
    eyebrow: "Tentang Perusahaan",
    title: "Mitra Strategis Transformasi & Infrastruktur TI",
    paragraphs: [
      "PT. Mitra Informatika Solusi (MIS) merupakan perusahaan Teknologi Informasi yang menyediakan layanan Sistem Integrator, Konsultan Teknologi Informasi, Solusi & Services.",
      "Kami menyediakan solusi integrasi menyeluruh yang mencakup Konsultasi Teknologi Informasi, Penyediaan Perangkat Keras & Perangkat Lunak, Perancangan Arsitektur Teknologi Informasi, serta Jasa Pemeliharaan Perangkat Keras & Perangkat Lunak.",
      "Produk dan layanan yang kami berikan merupakan hasil dari inovasi yang dikembangkan terus menerus dan disesuaikan berdasarkan kebutuhan pelanggan dalam setiap proses bisnis serta dilakukan oleh tim yang kompeten dan profesional.",
    ],
    highlights: [
      "Konsultasi Teknologi Informasi",
      "Penyediaan Perangkat Keras & Lunak",
      "Perancangan Arsitektur TI",
      "Pemeliharaan Hardware & Software",
    ],
    image: {
      src: "${import.meta.env.BASE_URL}/images/About.jpeg", // contoh: "/images/about-team.png"
      label:
        "About Visual — Enterprise IT Engineering & Architecture Discussion",
      ratio: "aspect-[4/3]",
    },
  },

  visionMission: {
    eyebrow: "Arah Strategis",
    title: "Visi & Misi Perusahaan",
    vision: {
      title: "Visi",
      content:
        "Menjadi perusahaan Teknologi Informasi terpercaya dengan mengutamakan konsistensi dalam kualitas dan layanan.",
    },
    mission: {
      title: "Misi",
      items: [
        "Fokus pada solusi komprehensif dengan inovasi produk dan layanan terbaik.",
        "Mengutamakan kepuasan pelanggan dalam pekerjaan.",
      ],
    },
  },

  values: {
    eyebrow: "Budaya Kerja",
    title: "Nilai Perusahaan",
    subtitle:
      "Standar etika dan eksekusi yang menjaga konsistensi setiap proyek.",
    items: [
      {
        id: 1,
        title: "Integritas",
        desc: "Kejujuran, transparansi, dan tata kelola yang dapat dipertanggungjawabkan.",
      },
      {
        id: 2,
        title: "Profesional",
        desc: "Eksekusi berbasis kompetensi teknis dan standar industri enterprise.",
      },
      {
        id: 3,
        title: "Bertanggung Jawab",
        desc: "Komitmen penuh terhadap SLA, keamanan, dan keberlanjutan sistem.",
      },
      {
        id: 4,
        title: "Inovasi",
        desc: "Adaptasi teknologi berkelanjutan sesuai dinamika proses bisnis klien.",
      },
      {
        id: 5,
        title: "Kerjasama Tim",
        desc: "Kolaborasi lintas fungsi yang selaras dari perancangan hingga operasional.",
      },
      {
        id: 6,
        title: "Kepuasan Klien",
        desc: "Solusi yang terukur dan berorientasi pada dampak bisnis jangka panjang.",
      },
    ],
  },

  services: {
    //eyebrow: "Portofolio",
    title: "Product & Services",
    subtitle:
      "Layanan terstruktur untuk infrastruktur, perangkat lunak, dan pendampingan operasional.",
    categories: [
      {
        id: "system-solution",
        code: "01",
        title: "System Solution",
        summary:
          "Fondasi infrastruktur yang andal, aman, dan siap skalabilitas.",
        imageSrc: "${import.meta.env.BASE_URL}/images/Server.jpeg", // contoh: "/images/service-system.png"
        imageLabel: "System Solution — Server Rack, Storage & Data Center",
        items: [
          "Server",
          "Storage",
          "Data Center",
          "Virtualization",
          "Server & System Management",
        ],
      },
      {
        id: "software",
        code: "02",
        title: "Software",
        summary:
          "Kapabilitas analitik, integrasi aplikasi, dan perlindungan data.",
        imageSrc: "${import.meta.env.BASE_URL}/images/Software.jpeg", // contoh: "/images/service-software.png"
        imageLabel: "Software — Business Intelligence & Backup Architecture",
        items: [
          "Business Analytic",
          "Social Analytic",
          "Business Intelligence",
          "WebSphere, SOA",
          "Backup Solution",
        ],
      },
      {
        id: "professional-services",
        code: "03",
        title: "Professional Services",
        summary:
          "Pendampingan menyeluruh dari konsultasi, implementasi, hingga pelatihan.",
        imageSrc: "${import.meta.env.BASE_URL}/images/Consult.jpeg", // contoh: "/images/service-professional.png"
        imageLabel:
          "Professional Services — Consulting, Managed Service & Training",
        items: [
          "Management Services",
          "Solution Consulting",
          "IT Managed Services",
          "Implementation Services",
          "Project Management",
          "Maintenance",
          "Training",
        ],
      },
    ],
  },

  partners: {
    eyebrow: "Ekosistem Global",
    title: "Partner Teknologi",
    subtitle:
      "Didukung prinsipal teknologi global untuk menjamin kompatibilitas dan dukungan resmi.",
    items: [
      {
        name: "Hewlett Packard Enterprise",
        short: "HPE",
        logo: "${import.meta.env.BASE_URL}/images/HPE.jpeg",
      },
      {
        name: "Lenovo",
        short: "LENOVO",
        logo: "${import.meta.env.BASE_URL}/images/Lenovo.jpeg",
      },
      {
        name: "Adobe",
        short: "ADOBE",
        logo: "${import.meta.env.BASE_URL}/images/Adobe.jpeg",
      },
      {
        name: "Microsoft",
        short: "MICROSOFT",
        logo: "${import.meta.env.BASE_URL}/images/Microsoft.jpeg",
      },
      {
        name: "Dell Technologies",
        short: "DELL",
        logo: "${import.meta.env.BASE_URL}/images/Dell.jpeg",
      },
      {
        name: "Epson",
        short: "EPSON",
        logo: "${import.meta.env.BASE_URL}/images/Epson.jpeg",
      },
    ],
  },

  contact: {
    eyebrow: "Hubungi Kami",
    title: "Kontak Kami",
    subtitle:
      "Diskusikan kebutuhan infrastruktur, integrasi sistem, atau pengadaan TI Anda.",
    address:
      "Apartemen Gateway Cicadas, Tower Emerald LG1 No. B.03, Jln Jend Ahmad Yani No.669, Cibeunying Kidul, Kota Bandung",
    email: "sales@mitrainformatikasolusi.co.id",
    whatsapp: {
      enabled: true,
      number: "6285135161553",
      label: "Chat WhatsApp",
      defaultMessage:
        "Halo PT. Mitra Informatika Solusi, saya ingin konsultasi terkait layanan IT.",
    },
    maps: {
      query:
        "Apartemen Gateway Cicadas, Jl. Jend. Ahmad Yani No.669, Cibeunying Kidul, Kota Bandung",
      embedSrc:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d990.2152379218181!2d107.64356955885889!3d-6.907225538697109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e790b45f0255%3A0x9f6c2b6171aa15e0!2sApartemen%20Gateway%20Cicadas%20By%20Gpro!5e0!3m2!1sen!2sid!4v1798605958330!5m2!1sen!2sid", // opsional: paste src dari Google Maps -> Share -> Embed a map
      externalUrl:
        "https://www.google.com/maps/search/?api=1&query=Apartemen+Gateway+Cicadas+Jl.+Jend.+Ahmad+Yani+No.669+Bandung",
    },
    map: {
      src: null,
      label: "Contact Visual — Peta Lokasi / Gedung Gateway Cicadas Bandung",
      ratio: "aspect-[16/10]",
    },
  },
};
