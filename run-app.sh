#!/usr/bin/env bash
set -e
echo "======================================================"
echo "  MONSAKUN KIDS - Instalasi dan Jalankan Otomatis"
echo "======================================================"
if [ ! -d "server/node_modules" ]; then
  echo "[1/3] Menginstal modul Server..."
  npm --prefix server install
fi
if [ ! -d "client/node_modules" ]; then
  echo "[2/3] Menginstal modul Tampilan Web..."
  npm --prefix client install
fi
echo "[3/3] Membuka MONSAKUN KIDS..."
echo "Halaman Siswa : http://localhost:5173/"
node dev.js
