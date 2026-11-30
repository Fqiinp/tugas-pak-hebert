@echo off
title MONSAKUN KIDS - Petualangan Soal Cerita SD
echo ======================================================
echo   MONSAKUN KIDS - Instalasi dan Jalankan Otomatis
echo ======================================================
if not exist "server\node_modules" (
  echo [1/3] Menginstal modul Server...
  call npm --prefix server install
)
if not exist "client\node_modules" (
  echo [2/3] Menginstal modul Tampilan Web...
  call npm --prefix client install
)
echo [3/3] Membuka MONSAKUN KIDS...
echo Halaman Siswa : http://localhost:5173/
call node dev.js
pause
