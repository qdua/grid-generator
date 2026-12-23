@echo off
rem Grid Generator: installer for Adobe Illustrator on Windows.
rem Install: double-click this file.   Remove: install.bat --uninstall
setlocal DisableDelayedExpansion
set "SRC=%~dp0"
set "DEST=%APPDATA%\Adobe\CEP\extensions\com.gridgenerator.panel"

if "%~1"=="--uninstall" (
    if exist "%DEST%" rmdir /s /q "%DEST%"
    echo Removed. Restart Illustrator.
    goto end
)

if not exist "%SRC%CSXS\manifest.xml" goto missing
if not exist "%SRC%jsx\host.jsx" goto missing

if exist "%DEST%" rmdir /s /q "%DEST%"
for %%d in (CSXS css js jsx icons) do (
    xcopy "%SRC%%%d" "%DEST%\%%d" /e /i /y /q >nul || goto failed
)
copy /y "%SRC%index.html" "%DEST%\" >nul || goto failed

rem Allow unsigned extensions (CEP developer mode).
for %%v in (9 10 11 12 13) do reg add "HKCU\Software\Adobe\CSXS.%%v" /v PlayerDebugMode /t REG_SZ /d 1 /f >nul

echo Done: "%DEST%"
echo Restart Illustrator, then open Window - Extensions - Grid Generator
goto end

:missing
echo Panel files not found. Extract the whole ZIP first, then run install.bat again.
goto end

:failed
echo Could not copy the files. Close Illustrator and run install.bat again.

:end
pause
