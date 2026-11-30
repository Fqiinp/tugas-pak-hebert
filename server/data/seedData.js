const seedQuestions = [
  {
    "id": "L1-Q1",
    "level": 1,
    "number": 1,
    "topic": "Penjumlahan",
    "theme": "Apel di Piring",
    "emoji": "🍎",
    "expression": "5 + 3 = 8",
    "goalPrompt": "Susun 3 kartu menjadi cerita tentang apel untuk hitungan 5 + 3 = 8!",
    "hint": "Pilih kartu 5 apel dan 3 apel, lalu tutup dengan kartu pertanyaan.",
    "cards": [
      {
        "id": "c1",
        "text": "Di piring ada 5 buah apel merah."
      },
      {
        "id": "c2",
        "text": "Ibu menaruh lagi 3 buah apel hijau."
      },
      {
        "id": "c3",
        "text": "Di piring ada 3 buah apel hijau."
      },
      {
        "id": "c4",
        "text": "Ibu menaruh lagi 5 buah apel merah."
      },
      {
        "id": "c5",
        "text": "Berapa jumlah semua apel di piring sekarang?"
      },
      {
        "id": "c6",
        "text": "Adik memakan 3 buah apel sampai habis."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c5"
      ],
      [
        "c3",
        "c4",
        "c5"
      ]
    ]
  },
  {
    "id": "L1-Q2",
    "level": 1,
    "number": 2,
    "topic": "Pengurangan",
    "theme": "Balon Terbang",
    "emoji": "🎈",
    "expression": "10 - 4 = 6",
    "goalPrompt": "Buat cerita pengurangan balon untuk hitungan 10 - 4 = 6!",
    "hint": "Mulai dari 10 balon, lalu 4 balon terbang, dan pertanyaan sisa balon.",
    "cards": [
      {
        "id": "c1",
        "text": "Rani memegang 10 balon warna-warni."
      },
      {
        "id": "c2",
        "text": "Sebanyak 4 balon terlepas terbang ke langit."
      },
      {
        "id": "c3",
        "text": "Berapa sisa balon yang dipegang Rani sekarang?"
      },
      {
        "id": "c4",
        "text": "Ayah membelikan Rani 4 balon lagi."
      },
      {
        "id": "c5",
        "text": "Rani mempunyai 10 topi kertas lucu."
      },
      {
        "id": "c6",
        "text": "Berapa jumlah semua balon Rani tadi?"
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L1-Q3",
    "level": 1,
    "number": 3,
    "topic": "Penjumlahan",
    "theme": "Ikan di Kolam",
    "emoji": "🐠",
    "expression": "6 + 4 = 10",
    "goalPrompt": "Susun cerita tentang ikan di kolam untuk hitungan 6 + 4 = 10!",
    "hint": "Ikan mas dulu atau ikan koi dulu dua-duanya benar!",
    "cards": [
      {
        "id": "c1",
        "text": "Di kolam ada 6 ekor ikan mas."
      },
      {
        "id": "c2",
        "text": "Di kolam juga ada 4 ekor ikan koi."
      },
      {
        "id": "c3",
        "text": "Berapa jumlah semua ikan di dalam kolam?"
      },
      {
        "id": "c4",
        "text": "Sebanyak 4 ekor ikan ditangkap jaring."
      },
      {
        "id": "c5",
        "text": "Di taman ada 6 ekor kupu-kupu."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ],
      [
        "c2",
        "c1",
        "c3"
      ]
    ]
  },
  {
    "id": "L1-Q4",
    "level": 1,
    "number": 4,
    "topic": "Pengurangan",
    "theme": "Kue Donat Adik",
    "emoji": "🍩",
    "expression": "9 - 3 = 6",
    "goalPrompt": "Susun cerita pengurangan kue donat untuk hitungan 9 - 3 = 6!",
    "hint": "Mulai dengan 9 donat di kotak, lalu 3 donat dimakan.",
    "cards": [
      {
        "id": "c1",
        "text": "Di dalam kotak ada 9 kue donat."
      },
      {
        "id": "c2",
        "text": "Sebanyak 3 kue donat dimakan oleh adik."
      },
      {
        "id": "c3",
        "text": "Berapa sisa kue donat di dalam kotak?"
      },
      {
        "id": "c4",
        "text": "Ibu menambah 3 kue donat ke kotak."
      },
      {
        "id": "c5",
        "text": "Berapa jumlah donat yang dimakan adik?"
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L1-Q5",
    "level": 1,
    "number": 5,
    "topic": "Penjumlahan",
    "theme": "Stiker Bintang",
    "emoji": "⭐",
    "expression": "7 + 5 = 12",
    "goalPrompt": "Buat cerita penjumlahan stiker bintang untuk 7 + 5 = 12!",
    "hint": "Gabungkan 7 stiker awal dengan 5 stiker baru.",
    "cards": [
      {
        "id": "c1",
        "text": "Bima punya 7 stiker bintang emas."
      },
      {
        "id": "c2",
        "text": "Bu Guru memberi Bima 5 stiker bintang lagi."
      },
      {
        "id": "c3",
        "text": "Bima punya 5 stiker bintang emas."
      },
      {
        "id": "c4",
        "text": "Bu Guru memberi Bima 7 stiker bintang lagi."
      },
      {
        "id": "c5",
        "text": "Berapa jumlah semua stiker bintang Bima?"
      },
      {
        "id": "c6",
        "text": "Bima menempel 5 stiker di dinding."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c5"
      ],
      [
        "c3",
        "c4",
        "c5"
      ]
    ]
  },
  {
    "id": "L1-Q6",
    "level": 1,
    "number": 6,
    "topic": "Pengurangan",
    "theme": "Pensil Warna Sisi",
    "emoji": "🖍️",
    "expression": "12 - 5 = 7",
    "goalPrompt": "Susun cerita pengurangan pensil warna untuk 12 - 5 = 7!",
    "hint": "Mulai dengan 12 pensil warna, lalu 5 pensil dipinjam teman.",
    "cards": [
      {
        "id": "c1",
        "text": "Sisi membawa 12 pensil warna ke sekolah."
      },
      {
        "id": "c2",
        "text": "Sebanyak 5 pensil warna dipinjam oleh temannya."
      },
      {
        "id": "c3",
        "text": "Berapa sisa pensil warna di tempat pensil Sisi?"
      },
      {
        "id": "c4",
        "text": "Sisi membeli 5 pensil warna baru."
      },
      {
        "id": "c5",
        "text": "Sisi membawa 12 buku cerita tipis."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L1-Q7",
    "level": 1,
    "number": 7,
    "topic": "Penjumlahan",
    "theme": "Bola di Keranjang",
    "emoji": "⚽",
    "expression": "8 + 6 = 14",
    "goalPrompt": "Susun cerita penjumlahan bola untuk hitungan 8 + 6 = 14!",
    "hint": "Bola merah dan bola biru boleh ditukar urutannya!",
    "cards": [
      {
        "id": "c1",
        "text": "Di keranjang ada 8 bola merah."
      },
      {
        "id": "c2",
        "text": "Di keranjang juga ada 6 bola biru."
      },
      {
        "id": "c3",
        "text": "Berapa jumlah seluruh bola di keranjang?"
      },
      {
        "id": "c4",
        "text": "Sebanyak 6 bola diambil untuk bermain."
      },
      {
        "id": "c5",
        "text": "Di rak ada 8 raket bulu tangkis."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ],
      [
        "c2",
        "c1",
        "c3"
      ]
    ]
  },
  {
    "id": "L1-Q8",
    "level": 1,
    "number": 8,
    "topic": "Pengurangan",
    "theme": "Permen Manis",
    "emoji": "🍬",
    "expression": "15 - 5 = 10",
    "goalPrompt": "Buat cerita pengurangan permen untuk hitungan 15 - 5 = 10!",
    "hint": "Mulai dari 15 permen, lalu 5 permen dibagikan.",
    "cards": [
      {
        "id": "c1",
        "text": "Dito memiliki 15 buah permen stroberi."
      },
      {
        "id": "c2",
        "text": "Dito membagikan 5 permen kepada adiknya."
      },
      {
        "id": "c3",
        "text": "Berapa sisa permen milik Dito sekarang?"
      },
      {
        "id": "c4",
        "text": "Ibu memberi Dito 5 permen lagi."
      },
      {
        "id": "c5",
        "text": "Berapa permen yang diterima adik?"
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L1-Q9",
    "level": 1,
    "number": 9,
    "topic": "Penjumlahan",
    "theme": "Buku di Meja",
    "emoji": "📚",
    "expression": "9 + 6 = 15",
    "goalPrompt": "Susun cerita penjumlahan buku untuk hitungan 9 + 6 = 15!",
    "hint": "Gabungkan 9 buku tulis dan 6 buku gambar.",
    "cards": [
      {
        "id": "c1",
        "text": "Di atas meja ada 9 buku tulis."
      },
      {
        "id": "c2",
        "text": "Di atas meja juga ada 6 buku gambar."
      },
      {
        "id": "c3",
        "text": "Berapa jumlah semua buku di atas meja?"
      },
      {
        "id": "c4",
        "text": "Sebanyak 6 buku dimasukkan ke dalam tas."
      },
      {
        "id": "c5",
        "text": "Di kursi ada 9 tas sekolah."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ],
      [
        "c2",
        "c1",
        "c3"
      ]
    ]
  },
  {
    "id": "L1-Q10",
    "level": 1,
    "number": 10,
    "topic": "Pengurangan",
    "theme": "Kelereng Kaca",
    "emoji": "🔮",
    "expression": "14 - 6 = 8",
    "goalPrompt": "Susun cerita pengurangan kelereng untuk hitungan 14 - 6 = 8!",
    "hint": "Mulai dari 14 kelereng, lalu 6 kelereng diberikan ke teman.",
    "cards": [
      {
        "id": "c1",
        "text": "Edo punya 14 butir kelereng kaca."
      },
      {
        "id": "c2",
        "text": "Sebanyak 6 kelereng diberikan kepada Beni."
      },
      {
        "id": "c3",
        "text": "Berapa sisa kelereng milik Edo sekarang?"
      },
      {
        "id": "c4",
        "text": "Edo menemukan 6 kelereng di halaman."
      },
      {
        "id": "c5",
        "text": "Berapa kelereng yang diterima Beni?"
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L2-Q1",
    "level": 2,
    "number": 1,
    "topic": "Perkalian",
    "theme": "Sepatu di Rak",
    "emoji": "👟",
    "expression": "2 × 4 = 8",
    "goalPrompt": "Susun cerita perkalian sepatu untuk hitungan 2 × 4 = 8!",
    "hint": "Pilih 4 pasang sepatu yang tiap pasang berisi 2 sepatu (atau 2 rak × 4 sepatu).",
    "cards": [
      {
        "id": "c1",
        "text": "Di rak ada 4 pasang sepatu sekolah."
      },
      {
        "id": "c2",
        "text": "Setiap pasang terdiri dari 2 buah sepatu."
      },
      {
        "id": "c3",
        "text": "Berapa buah jumlah semua sepatu di rak?"
      },
      {
        "id": "c4",
        "text": "Di rak ada 2 tingkat penyimpanan sepatu."
      },
      {
        "id": "c5",
        "text": "Setiap tingkat berisi 4 buah sepatu."
      },
      {
        "id": "c6",
        "text": "Sebanyak 2 sepatu sedang dicuci ibu."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ],
      [
        "c4",
        "c5",
        "c3"
      ]
    ]
  },
  {
    "id": "L2-Q2",
    "level": 2,
    "number": 2,
    "topic": "Pembagian",
    "theme": "Membagi Donat",
    "emoji": "🍩",
    "expression": "6 ÷ 2 = 3",
    "goalPrompt": "Buat cerita pembagian donat ke 2 piring untuk 6 ÷ 2 = 3!",
    "hint": "Mulai dengan 6 donat, lalu dibagi sama banyak ke 2 piring.",
    "cards": [
      {
        "id": "c1",
        "text": "Ibu menyiapkan 6 buah donat cokelat."
      },
      {
        "id": "c2",
        "text": "Donat itu dibagi sama banyak ke 2 piring."
      },
      {
        "id": "c3",
        "text": "Berapa buah donat di setiap piring?"
      },
      {
        "id": "c4",
        "text": "Setiap piring diisi 6 buah donat."
      },
      {
        "id": "c5",
        "text": "Berapa jumlah semua piring ibu?"
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L2-Q3",
    "level": 2,
    "number": 3,
    "topic": "Perkalian",
    "theme": "Bunga di Vas",
    "emoji": "🌷",
    "expression": "3 × 3 = 9",
    "goalPrompt": "Susun cerita perkalian bunga di vas untuk hitungan 3 × 3 = 9!",
    "hint": "3 vas bunga dengan masing-masing 3 tangkai bunga.",
    "cards": [
      {
        "id": "c1",
        "text": "Di meja ada 3 buah vas bunga cantik."
      },
      {
        "id": "c2",
        "text": "Setiap vas berisi 3 tangkai bunga mawar."
      },
      {
        "id": "c3",
        "text": "Berapa tangkai jumlah semua bunga mawar?"
      },
      {
        "id": "c4",
        "text": "Sebanyak 3 tangkai bunga layu."
      },
      {
        "id": "c5",
        "text": "Di taman ada 3 pohon mangga."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L2-Q4",
    "level": 2,
    "number": 4,
    "topic": "Pembagian",
    "theme": "Membagi Jeruk",
    "emoji": "🍊",
    "expression": "8 ÷ 4 = 2",
    "goalPrompt": "Buat cerita pembagian jeruk kepada 4 anak untuk 8 ÷ 4 = 2!",
    "hint": "8 buah jeruk dibagi sama banyak kepada 4 anak.",
    "cards": [
      {
        "id": "c1",
        "text": "Nenek memiliki 8 buah jeruk manis."
      },
      {
        "id": "c2",
        "text": "Jeruk itu dibagikan rata kepada 4 anak."
      },
      {
        "id": "c3",
        "text": "Berapa buah jeruk yang diterima setiap anak?"
      },
      {
        "id": "c4",
        "text": "Setiap anak memberi nenek 8 buah jeruk."
      },
      {
        "id": "c5",
        "text": "Nenek memakan 4 buah jeruk."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L2-Q5",
    "level": 2,
    "number": 5,
    "topic": "Perkalian",
    "theme": "Kotak Pensil",
    "emoji": "✏️",
    "expression": "2 × 5 = 10",
    "goalPrompt": "Susun cerita perkalian kotak pensil untuk hitungan 2 × 5 = 10!",
    "hint": "Ada 2 cara benar (2 kotak × 5 pensil atau 5 kotak × 2 pensil).",
    "cards": [
      {
        "id": "c1",
        "text": "Lala memiliki 2 kotak pensil."
      },
      {
        "id": "c2",
        "text": "Setiap kotak berisi 5 batang pensil."
      },
      {
        "id": "c3",
        "text": "Berapa batang jumlah semua pensil Lala?"
      },
      {
        "id": "c4",
        "text": "Lala memiliki 5 kotak pensil."
      },
      {
        "id": "c5",
        "text": "Setiap kotak berisi 2 batang pensil."
      },
      {
        "id": "c6",
        "text": "Lala meminjamkan 2 pensil ke temannya."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ],
      [
        "c4",
        "c5",
        "c3"
      ]
    ]
  },
  {
    "id": "L2-Q6",
    "level": 2,
    "number": 6,
    "topic": "Pembagian",
    "theme": "Membagi Permen",
    "emoji": "🍭",
    "expression": "10 ÷ 2 = 5",
    "goalPrompt": "Susun cerita pembagian 10 permen kepada 2 teman untuk 10 ÷ 2 = 5!",
    "hint": "10 permen dibagi rata kepada 2 teman.",
    "cards": [
      {
        "id": "c1",
        "text": "Rafi punya 10 permen lolipop."
      },
      {
        "id": "c2",
        "text": "Permen itu dibagi sama banyak kepada 2 temannya."
      },
      {
        "id": "c3",
        "text": "Berapa permen yang didapat setiap teman?"
      },
      {
        "id": "c4",
        "text": "Rafi membeli lagi 2 permen lolipop."
      },
      {
        "id": "c5",
        "text": "Berapa jumlah teman yang bermain bersama Rafi?"
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L2-Q7",
    "level": 2,
    "number": 7,
    "topic": "Perkalian",
    "theme": "Piring Kue Bolu",
    "emoji": "🍰",
    "expression": "3 × 4 = 12",
    "goalPrompt": "Buat cerita perkalian piring kue bolu untuk 3 × 4 = 12!",
    "hint": "3 piring × 4 kue atau 4 piring × 3 kue keduanya benar!",
    "cards": [
      {
        "id": "c1",
        "text": "Di meja ada 3 piring kue bolu."
      },
      {
        "id": "c2",
        "text": "Setiap piring berisi 4 potong kue bolu."
      },
      {
        "id": "c3",
        "text": "Berapa potong jumlah semua kue bolu?"
      },
      {
        "id": "c4",
        "text": "Di meja ada 4 piring kue bolu."
      },
      {
        "id": "c5",
        "text": "Setiap piring berisi 3 potong kue bolu."
      },
      {
        "id": "c6",
        "text": "Sebanyak 3 potong kue dimakan ayah."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ],
      [
        "c4",
        "c5",
        "c3"
      ]
    ]
  },
  {
    "id": "L2-Q8",
    "level": 2,
    "number": 8,
    "topic": "Pembagian",
    "theme": "Membagi Kue ke Kotak",
    "emoji": "🧁",
    "expression": "12 ÷ 3 = 4",
    "goalPrompt": "Susun cerita pembagian 12 kue ke dalam 3 kotak untuk 12 ÷ 3 = 4!",
    "hint": "Mulai dari 12 kue, lalu dimasukkan sama banyak ke 3 kotak.",
    "cards": [
      {
        "id": "c1",
        "text": "Kakak membuat 12 kue mangkuk manis."
      },
      {
        "id": "c2",
        "text": "Kue itu dimasukkan sama banyak ke 3 kotak."
      },
      {
        "id": "c3",
        "text": "Berapa kue mangkuk di dalam setiap kotak?"
      },
      {
        "id": "c4",
        "text": "Setiap kotak berisi 12 kue mangkuk."
      },
      {
        "id": "c5",
        "text": "Kakak memakan 3 kue mangkuk."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L2-Q9",
    "level": 2,
    "number": 9,
    "topic": "Perkalian",
    "theme": "Kaki Anak Kucing",
    "emoji": "🐱",
    "expression": "4 × 4 = 16",
    "goalPrompt": "Susun cerita perkalian kaki kucing untuk hitungan 4 × 4 = 16!",
    "hint": "4 ekor kucing dengan masing-masing 4 kaki.",
    "cards": [
      {
        "id": "c1",
        "text": "Di halaman bermain 4 ekor anak kucing lucu."
      },
      {
        "id": "c2",
        "text": "Setiap anak kucing mempunyai 4 kaki."
      },
      {
        "id": "c3",
        "text": "Berapa jumlah semua kaki anak kucing itu?"
      },
      {
        "id": "c4",
        "text": "Sebanyak 4 kucing tidur di keranjang."
      },
      {
        "id": "c5",
        "text": "Di kolam berenang 4 ekor bebek."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L2-Q10",
    "level": 2,
    "number": 10,
    "topic": "Pembagian",
    "theme": "Membagi Stiker Lucu",
    "emoji": "🐼",
    "expression": "15 ÷ 5 = 3",
    "goalPrompt": "Buat cerita pembagian 15 stiker panda kepada 5 anak untuk 15 ÷ 5 = 3!",
    "hint": "15 stiker dibagi rata kepada 5 anak.",
    "cards": [
      {
        "id": "c1",
        "text": "Tia memiliki 15 lembar stiker panda lucu."
      },
      {
        "id": "c2",
        "text": "Stiker itu dibagikan rata kepada 5 temannya."
      },
      {
        "id": "c3",
        "text": "Berapa stiker yang diterima setiap teman Tia?"
      },
      {
        "id": "c4",
        "text": "Tia membeli 5 lembar stiker baru."
      },
      {
        "id": "c5",
        "text": "Berapa stiker yang disimpan Tia sendiri?"
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L3-Q1",
    "level": 3,
    "number": 1,
    "topic": "Campuran",
    "theme": "Pensil di Kotak & Meja",
    "emoji": "🖊️",
    "expression": "(2 × 3) + 2 = 8",
    "goalPrompt": "Susun cerita hitungan (2 × 3) + 2 = 8!",
    "hint": "Gabungkan 2 kotak pensil (isi 3) dengan 2 pensil lepas. Boleh dibolak-balik!",
    "cards": [
      {
        "id": "c1",
        "text": "Ada 2 kotak yang masing-masing berisi 3 pensil."
      },
      {
        "id": "c2",
        "text": "Di sampingnya ada lagi 2 pensil lepas."
      },
      {
        "id": "c3",
        "text": "Berapa batang jumlah semua pensil itu?"
      },
      {
        "id": "c4",
        "text": "Di meja ada 2 batang pensil lepas."
      },
      {
        "id": "c5",
        "text": "Ibu menaruh 2 kotak berisi masing-masing 3 pensil."
      },
      {
        "id": "c6",
        "text": "Sebanyak 2 pensil disimpan di tas."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ],
      [
        "c4",
        "c5",
        "c3"
      ]
    ]
  },
  {
    "id": "L3-Q2",
    "level": 3,
    "number": 2,
    "topic": "Campuran",
    "theme": "Kue di Piring Dimakan",
    "emoji": "🍪",
    "expression": "(3 × 3) - 2 = 7",
    "goalPrompt": "Buat cerita hitungan (3 × 3) - 2 = 7!",
    "hint": "3 piring berisi 3 kue, lalu 2 kue dimakan.",
    "cards": [
      {
        "id": "c1",
        "text": "Ibu menata 3 piring berisi masing-masing 3 kue."
      },
      {
        "id": "c2",
        "text": "Sebanyak 2 kue dimakan oleh adik."
      },
      {
        "id": "c3",
        "text": "Berapa sisa kue yang ada di piring sekarang?"
      },
      {
        "id": "c4",
        "text": "Ibu menambah 2 kue ke piring."
      },
      {
        "id": "c5",
        "text": "Berapa kue yang dimakan oleh adik?"
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L3-Q3",
    "level": 3,
    "number": 3,
    "topic": "Campuran",
    "theme": "Mobil Mainan",
    "emoji": "🚗",
    "expression": "4 + 3 + 2 = 9",
    "goalPrompt": "Susun cerita penjumlahan mobil mainan untuk 4 + 3 + 2 = 9!",
    "hint": "Gabungkan 4 mobil merah + 3 mobil biru, lalu tambah 2 mobil kuning.",
    "cards": [
      {
        "id": "c1",
        "text": "Rafi punya 4 mobil merah dan 3 mobil biru."
      },
      {
        "id": "c2",
        "text": "Ayah membelikan Rafi 2 mobil kuning lagi."
      },
      {
        "id": "c3",
        "text": "Berapa jumlah semua mobil mainan Rafi?"
      },
      {
        "id": "c4",
        "text": "Rafi punya 2 mobil mainan kuning."
      },
      {
        "id": "c5",
        "text": "Kakak memberinya 4 mobil merah dan 3 mobil biru."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ],
      [
        "c4",
        "c5",
        "c3"
      ]
    ]
  },
  {
    "id": "L3-Q4",
    "level": 3,
    "number": 4,
    "topic": "Campuran",
    "theme": "Balon Meletus",
    "emoji": "🎈",
    "expression": "10 - 3 - 2 = 5",
    "goalPrompt": "Susun cerita balon untuk hitungan 10 - 3 - 2 = 5!",
    "hint": "Mulai dari 10 balon, lalu 3 meletus dan 2 terbang.",
    "cards": [
      {
        "id": "c1",
        "text": "Budi memegang 10 balon pesta."
      },
      {
        "id": "c2",
        "text": "Sebanyak 3 balon meletus dan 2 balon terbang."
      },
      {
        "id": "c3",
        "text": "Berapa sisa balon yang dipegang Budi?"
      },
      {
        "id": "c4",
        "text": "Budi mendapat 3 balon merah dan 2 balon biru."
      },
      {
        "id": "c5",
        "text": "Berapa jumlah balon yang meletus?"
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L3-Q5",
    "level": 3,
    "number": 5,
    "topic": "Campuran",
    "theme": "Berbagi Permen",
    "emoji": "🍬",
    "expression": "(8 - 2) ÷ 2 = 3",
    "goalPrompt": "Buat cerita hitungan (8 - 2) ÷ 2 = 3!",
    "hint": "Dari 8 permen, 2 dimakan sendiri, lalu sisanya dibagi 2 teman.",
    "cards": [
      {
        "id": "c1",
        "text": "Nisa punya 8 permen, lalu 2 permen dimakan sendiri."
      },
      {
        "id": "c2",
        "text": "Sisa permennya dibagi rata kepada 2 temannya."
      },
      {
        "id": "c3",
        "text": "Berapa permen yang diterima setiap teman Nisa?"
      },
      {
        "id": "c4",
        "text": "Nisa membeli 2 permen lagi."
      },
      {
        "id": "c5",
        "text": "Berapa permen yang dimakan Nisa?"
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L3-Q6",
    "level": 3,
    "number": 6,
    "topic": "Campuran",
    "theme": "Stiker di 2 Buku",
    "emoji": "📘",
    "expression": "(2 × 4) ÷ 2 = 4",
    "goalPrompt": "Susun cerita stiker untuk hitungan (2 × 4) ÷ 2 = 4!",
    "hint": "2 lembar × 4 stiker (atau 4 lembar × 2 stiker), lalu dibagi ke 2 buku.",
    "cards": [
      {
        "id": "c1",
        "text": "Dino punya 2 lembar berisi masing-masing 4 stiker."
      },
      {
        "id": "c2",
        "text": "Semua stiker itu ditempel rata ke dalam 2 buku."
      },
      {
        "id": "c3",
        "text": "Berapa stiker yang tertempel di setiap buku?"
      },
      {
        "id": "c4",
        "text": "Dino punya 4 lembar berisi masing-masing 2 stiker."
      },
      {
        "id": "c5",
        "text": "Dino memberi 2 stikernya kepada adik."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ],
      [
        "c4",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L3-Q7",
    "level": 3,
    "number": 7,
    "topic": "Campuran",
    "theme": "Koin Emas",
    "emoji": "🪙",
    "expression": "(3 × 2) + 4 = 10",
    "goalPrompt": "Susun cerita koin emas untuk hitungan (3 × 2) + 4 = 10!",
    "hint": "Gabungkan 3 kantong (isi 2 koin) dengan 4 koin tambahan!",
    "cards": [
      {
        "id": "c1",
        "text": "Maya punya 3 kantong yang tiap kantong berisi 2 koin."
      },
      {
        "id": "c2",
        "text": "Maya mendapat bonus 4 koin lagi."
      },
      {
        "id": "c3",
        "text": "Berapa jumlah semua koin milik Maya?"
      },
      {
        "id": "c4",
        "text": "Maya sudah punya 4 koin di saku."
      },
      {
        "id": "c5",
        "text": "Maya mendapat 3 kantong berisi masing-masing 2 koin."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ],
      [
        "c4",
        "c5",
        "c3"
      ]
    ]
  },
  {
    "id": "L3-Q8",
    "level": 3,
    "number": 8,
    "topic": "Campuran",
    "theme": "Buah Stroberi",
    "emoji": "🍓",
    "expression": "(4 × 3) - 2 = 10",
    "goalPrompt": "Buat cerita stroberi untuk hitungan (4 × 3) - 2 = 10!",
    "hint": "4 mangkuk × 3 stroberi, lalu 2 stroberi dimakan.",
    "cards": [
      {
        "id": "c1",
        "text": "Ibu menaruh 4 mangkuk berisi masing-masing 3 stroberi."
      },
      {
        "id": "c2",
        "text": "Sebanyak 2 buah stroberi dimakan oleh kakak."
      },
      {
        "id": "c3",
        "text": "Berapa sisa stroberi di mangkuk sekarang?"
      },
      {
        "id": "c4",
        "text": "Ibu menambah 2 buah stroberi ke mangkuk."
      },
      {
        "id": "c5",
        "text": "Berapa mangkuk stroberi yang disiapkan ibu?"
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L3-Q9",
    "level": 3,
    "number": 9,
    "topic": "Campuran",
    "theme": "Gabung & Bagi Kelereng",
    "emoji": "🎲",
    "expression": "(4 + 2) ÷ 2 = 3",
    "goalPrompt": "Susun cerita kelereng untuk hitungan (4 + 2) ÷ 2 = 3!",
    "hint": "Gabungkan 4 kelereng dan 2 kelereng, lalu bagi rata ke 2 anak.",
    "cards": [
      {
        "id": "c1",
        "text": "Adi punya 4 kelereng dan Budi punya 2 kelereng."
      },
      {
        "id": "c2",
        "text": "Semua kelereng digabung lalu dibagi rata ke 2 anak."
      },
      {
        "id": "c3",
        "text": "Berapa kelereng yang didapat setiap anak?"
      },
      {
        "id": "c4",
        "text": "Budi punya 2 kelereng dan Adi punya 4 kelereng."
      },
      {
        "id": "c5",
        "text": "Sebanyak 2 kelereng hilang di rumput."
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ],
      [
        "c4",
        "c2",
        "c3"
      ]
    ]
  },
  {
    "id": "L3-Q10",
    "level": 3,
    "number": 10,
    "topic": "Campuran",
    "theme": "Bintang Hadiah",
    "emoji": "🏆",
    "expression": "(3 × 4) - 4 = 8",
    "goalPrompt": "Susun cerita tantangan terakhir untuk hitungan (3 × 4) - 4 = 8!",
    "hint": "3 papan × 4 bintang, lalu 4 bintang ditukar hadiah.",
    "cards": [
      {
        "id": "c1",
        "text": "Zaki punya 3 papan berisi masing-masing 4 bintang."
      },
      {
        "id": "c2",
        "text": "Sebanyak 4 bintang ditukar dengan penghapus lucu."
      },
      {
        "id": "c3",
        "text": "Berapa sisa bintang yang dimiliki Zaki sekarang?"
      },
      {
        "id": "c4",
        "text": "Zaki mendapat 4 bintang tambahan dari guru."
      },
      {
        "id": "c5",
        "text": "Berapa penghapus yang didapatkan Zaki?"
      }
    ],
    "validCombinations": [
      [
        "c1",
        "c2",
        "c3"
      ]
    ]
  }
];

const seedStudents = [
  {
    "id": "stu-01",
    "name": "Alya Putri",
    "absen": 1,
    "avatar": "🦄",
    "password": "1234",
    "bio": "Suka matematika & menggambar!",
    "score": 2850,
    "solvedIds": [
      "L1-Q1",
      "L1-Q2",
      "L1-Q3",
      "L1-Q4",
      "L1-Q5",
      "L1-Q6",
      "L1-Q7",
      "L1-Q8",
      "L1-Q9",
      "L1-Q10",
      "L2-Q1",
      "L2-Q2",
      "L2-Q3",
      "L2-Q4",
      "L2-Q5",
      "L2-Q6",
      "L2-Q7",
      "L2-Q8",
      "L2-Q9",
      "L2-Q10",
      "L3-Q1",
      "L3-Q2",
      "L3-Q3",
      "L3-Q4",
      "L3-Q5",
      "L3-Q6",
      "L3-Q7",
      "L3-Q8",
      "L3-Q9"
    ],
    "attempts": 30
  },
  {
    "id": "stu-02",
    "name": "Rizky Pratama",
    "absen": 2,
    "avatar": "🦁",
    "password": "1234",
    "bio": "Semangat kumpulkan bintang!",
    "score": 2700,
    "solvedIds": [
      "L1-Q1",
      "L1-Q2",
      "L1-Q3",
      "L1-Q4",
      "L1-Q5",
      "L1-Q6",
      "L1-Q7",
      "L1-Q8",
      "L1-Q9",
      "L1-Q10",
      "L2-Q1",
      "L2-Q2",
      "L2-Q3",
      "L2-Q4",
      "L2-Q5",
      "L2-Q6",
      "L2-Q7",
      "L2-Q8",
      "L2-Q9",
      "L2-Q10",
      "L3-Q1",
      "L3-Q2",
      "L3-Q3",
      "L3-Q4",
      "L3-Q5",
      "L3-Q6",
      "L3-Q7"
    ],
    "attempts": 29
  },
  {
    "id": "stu-03",
    "name": "Nabila Zahra",
    "absen": 3,
    "avatar": "🐰",
    "password": "1234",
    "bio": "Senang menyusun cerita seru.",
    "score": 2550,
    "solvedIds": [
      "L1-Q1",
      "L1-Q2",
      "L1-Q3",
      "L1-Q4",
      "L1-Q5",
      "L1-Q6",
      "L1-Q7",
      "L1-Q8",
      "L1-Q9",
      "L1-Q10",
      "L2-Q1",
      "L2-Q2",
      "L2-Q3",
      "L2-Q4",
      "L2-Q5",
      "L2-Q6",
      "L2-Q7",
      "L2-Q8",
      "L2-Q9",
      "L2-Q10",
      "L3-Q1",
      "L3-Q2",
      "L3-Q3",
      "L3-Q4",
      "L3-Q5",
      "L3-Q6"
    ],
    "attempts": 28
  },
  {
    "id": "stu-04",
    "name": "Fajar Nugraha",
    "absen": 4,
    "avatar": "🐯",
    "password": "1234",
    "bio": "Ayo kejar juara 1!",
    "score": 2380,
    "solvedIds": [
      "L1-Q1",
      "L1-Q2",
      "L1-Q3",
      "L1-Q4",
      "L1-Q5",
      "L1-Q6",
      "L1-Q7",
      "L1-Q8",
      "L1-Q9",
      "L1-Q10",
      "L2-Q1",
      "L2-Q2",
      "L2-Q3",
      "L2-Q4",
      "L2-Q5",
      "L2-Q6",
      "L2-Q7",
      "L2-Q8",
      "L2-Q9",
      "L2-Q10",
      "L3-Q1",
      "L3-Q2",
      "L3-Q3",
      "L3-Q4"
    ],
    "attempts": 27
  },
  {
    "id": "stu-05",
    "name": "Kirana Dewi",
    "absen": 5,
    "avatar": "🐼",
    "password": "1234",
    "bio": "Belajar sambil bermain!",
    "score": 2200,
    "solvedIds": [
      "L1-Q1",
      "L1-Q2",
      "L1-Q3",
      "L1-Q4",
      "L1-Q5",
      "L1-Q6",
      "L1-Q7",
      "L1-Q8",
      "L1-Q9",
      "L1-Q10",
      "L2-Q1",
      "L2-Q2",
      "L2-Q3",
      "L2-Q4",
      "L2-Q5",
      "L2-Q6",
      "L2-Q7",
      "L2-Q8",
      "L2-Q9",
      "L2-Q10",
      "L3-Q1",
      "L3-Q2"
    ],
    "attempts": 25
  },
  {
    "id": "stu-06",
    "name": "Dimas Arya",
    "absen": 6,
    "avatar": "🦊",
    "password": "1234",
    "bio": "Suka soal perkalian.",
    "score": 2050,
    "solvedIds": [
      "L1-Q1",
      "L1-Q2",
      "L1-Q3",
      "L1-Q4",
      "L1-Q5",
      "L1-Q6",
      "L1-Q7",
      "L1-Q8",
      "L1-Q9",
      "L1-Q10",
      "L2-Q1",
      "L2-Q2",
      "L2-Q3",
      "L2-Q4",
      "L2-Q5",
      "L2-Q6",
      "L2-Q7",
      "L2-Q8",
      "L2-Q9",
      "L2-Q10",
      "L3-Q1"
    ],
    "attempts": 24
  },
  {
    "id": "stu-07",
    "name": "Siti Aisyah",
    "absen": 7,
    "avatar": "🐨",
    "password": "1234",
    "bio": "Hobi membaca buku cerita.",
    "score": 1900,
    "solvedIds": [
      "L1-Q1",
      "L1-Q2",
      "L1-Q3",
      "L1-Q4",
      "L1-Q5",
      "L1-Q6",
      "L1-Q7",
      "L1-Q8",
      "L1-Q9",
      "L1-Q10",
      "L2-Q1",
      "L2-Q2",
      "L2-Q3",
      "L2-Q4",
      "L2-Q5",
      "L2-Q6",
      "L2-Q7",
      "L2-Q8",
      "L2-Q9"
    ],
    "attempts": 21
  },
  {
    "id": "stu-08",
    "name": "Rafi Fauzan",
    "absen": 8,
    "avatar": "🐶",
    "password": "1234",
    "bio": "Pantang menyerah!",
    "score": 1750,
    "solvedIds": [
      "L1-Q1",
      "L1-Q2",
      "L1-Q3",
      "L1-Q4",
      "L1-Q5",
      "L1-Q6",
      "L1-Q7",
      "L1-Q8",
      "L1-Q9",
      "L1-Q10",
      "L2-Q1",
      "L2-Q2",
      "L2-Q3",
      "L2-Q4",
      "L2-Q5",
      "L2-Q6",
      "L2-Q7",
      "L2-Q8"
    ],
    "attempts": 21
  },
  {
    "id": "stu-09",
    "name": "Cantika Bunga",
    "absen": 9,
    "avatar": "🐱",
    "password": "1234",
    "bio": "Suka warna pink & kucing.",
    "score": 1600,
    "solvedIds": [
      "L1-Q1",
      "L1-Q2",
      "L1-Q3",
      "L1-Q4",
      "L1-Q5",
      "L1-Q6",
      "L1-Q7",
      "L1-Q8",
      "L1-Q9",
      "L1-Q10",
      "L2-Q1",
      "L2-Q2",
      "L2-Q3",
      "L2-Q4",
      "L2-Q5",
      "L2-Q6"
    ],
    "attempts": 19
  },
  {
    "id": "stu-10",
    "name": "Bagas Prakoso",
    "absen": 10,
    "avatar": "🐸",
    "password": "1234",
    "bio": "Siap menyelesaikan semua level!",
    "score": 1450,
    "solvedIds": [
      "L1-Q1",
      "L1-Q2",
      "L1-Q3",
      "L1-Q4",
      "L1-Q5",
      "L1-Q6",
      "L1-Q7",
      "L1-Q8",
      "L1-Q9",
      "L1-Q10",
      "L2-Q1",
      "L2-Q2",
      "L2-Q3",
      "L2-Q4",
      "L2-Q5"
    ],
    "attempts": 18
  }
];

module.exports = { seedQuestions, seedStudents };
