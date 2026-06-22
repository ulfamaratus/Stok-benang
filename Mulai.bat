@echo off
title Menjalankan Aplikasi Stok Benang
echo =======================================================
echo   MENJALANKAN APLIKASI STOK BENANG (API + WEB WEB)
echo =======================================================
echo.
echo [1/3] Memeriksa dan menginstal dependensi...
call npm install
echo.
echo [2/3] Membuka browser ke Halaman Login...
start http://localhost:5173/login
echo.
echo [3/3] Menjalankan server backend (API) dan frontend (Web)...
echo Tekan Ctrl+C untuk menghentikan server.
echo.
npm run dev
pause
