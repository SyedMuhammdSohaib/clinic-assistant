@echo off
rem Backs up the clinic database and the prescription photos. Safe to run as often as you like.
rem Backups go to ..\clinic-backups (next to this folder), or to BACKUP_DIR if you set it:
rem   setx BACKUP_DIR "D:\clinic-backups"
rem The newest 30 are kept (BACKUP_KEEP changes that). Needs PostgreSQL running (start.bat).
rem Run with /quiet (for a scheduled task) to close without waiting for a key.
title Clinic backup
cd /d "%~dp0"

if not exist run-backend.bat (echo run-backend.bat nahi mili. & if /i not "%~1"=="/quiet" pause & exit /b 1)
if not exist .venv\Scripts\python.exe (echo .venv nahi mila. Pehle setup.bat chalayein. & if /i not "%~1"=="/quiet" pause & exit /b 1)
if not defined PGBIN if exist "C:\Program Files\PostgreSQL\17\bin\pg_dump.exe" set "PGBIN=C:\Program Files\PostgreSQL\17\bin"

.venv\Scripts\python backend\scripts\backup_db.py run-backend.bat
set "RESULT=%errorlevel%"
if not "%RESULT%"=="0" echo Backup NAHI bana. Upar ka paigham dekhein.
rem Also onto the backup USB when it is plugged in (set it up once with usb-backup.bat).
if "%RESULT%"=="0" (
  .venv\Scripts\python backend\scripts\copy_backups_to_usb.py --quiet || echo Backup ban gaya, lekin USB par copy NAHI hua. Upar ka paigham dekhein.
)
if /i not "%~1"=="/quiet" pause
exit /b %RESULT%
