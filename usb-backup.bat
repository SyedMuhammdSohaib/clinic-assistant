@echo off
rem Copies the clinic backups (from backup.bat) to the backup USB. Nothing on the USB is deleted.
rem First time: plug in the USB and run this; it asks for the USB's letter (for example F:).
rem After that the USB is found by itself, whatever letter it gets, and backup.bat also copies to it
rem every time it runs while the USB is plugged in.
title Clinic backup to USB
cd /d "%~dp0"
if not exist .venv\Scripts\python.exe (echo .venv nahi mila. Pehle setup.bat chalayein. & pause & exit /b 1)

.venv\Scripts\python backend\scripts\copy_backups_to_usb.py
if not errorlevel 1 goto done

echo.
echo Agar yeh pehli dafa hai to USB ka letter likhein (File Explorer mein dekhein, jaise F:),
set "USB="
set /p "USB=ya sirf Enter dabayein: "
if "%USB%"=="" goto done
.venv\Scripts\python backend\scripts\copy_backups_to_usb.py --setup "%USB%"
if errorlevel 1 echo USB par copy NAHI hua. Upar ka paigham dekhein.

:done
pause
