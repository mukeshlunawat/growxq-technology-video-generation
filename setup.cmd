@echo off
rem One-time setup for Windows after cloning. Double-click this file, or run setup.cmd in a terminal.
rem (macOS / Linux / cloud sessions: bash setup.sh)
setlocal EnableExtensions
cd /d "%~dp0"
set "ROOT=%~dp0"
if "%ROOT:~-1%"=="\" set "ROOT=%ROOT:~0,-1%"

echo 1/5 Checking tools: node 20+, npm, ffmpeg, git, git-lfs, python
for %%T in (node npm ffmpeg ffprobe git git-lfs) do (
  where %%T >nul 2>nul || echo WARNING: missing %%T. Install it, then run setup.cmd again.
)
set "NODEMAJ="
for /f "tokens=1 delims=." %%V in ('node -p process.versions.node 2^>nul') do set "NODEMAJ=%%V"
if defined NODEMAJ if %NODEMAJ% LSS 20 echo WARNING: Node %NODEMAJ% found; Node 20 or newer is needed.
where git-lfs >nul 2>nul
if not errorlevel 1 (
  git lfs install >nul
  git -C "%ROOT%" lfs pull
)

echo 2/5 Installing the Remotion kit
pushd "%ROOT%\tools\growxq-remotion" || goto :fail
call npm install || goto :fail
node scripts\install-whisper.mjs || goto :fail
popd

echo 3/5 Installing video-shotcraft template packages
if exist "%ROOT%\.claude\skills\video-shotcraft\template\package.json" (
  pushd "%ROOT%\.claude\skills\video-shotcraft\template" || goto :fail
  call npm install || goto :fail
  popd
)

echo 4/5 Installing HyperFrames, telemetry off, and the earshot sound-effect maker
set "HYPERFRAMES_NO_TELEMETRY=1"
set "HF=%ROOT%\tools\hyperframes"
if not exist "%HF%" mkdir "%HF%"
pushd "%HF%" || goto :fail
if not exist package.json call npm init -y >nul
call npm install --save-exact hyperframes@0.10.23 || goto :fail
popd

set "ES=%ROOT%\tools\earshot"
if exist "%ES%\pyproject.toml" goto :earshot_python
rem the folder already holds a tracked file, so clone elsewhere and copy the tool in
set "TMPD=%TEMP%\earshot-%RANDOM%%RANDOM%"
git clone -q https://github.com/Leonxlnx/earshot "%TMPD%" || goto :fail
git -C "%TMPD%" -c advice.detachedHead=false checkout -q 7a7f7c5 || goto :fail
if not exist "%ES%" mkdir "%ES%"
robocopy "%TMPD%" "%ES%" /E /XD .git /NFL /NDL /NJH /NJS /NP >nul
if errorlevel 8 goto :fail
rmdir /s /q "%TMPD%"

:earshot_python
rem Prefer the "py" launcher: the plain "python" command can be the Microsoft Store shortcut, which installs nothing.
set "PY="
py -3 --version >nul 2>nul && set "PY=py -3"
if not defined PY python --version >nul 2>nul && set "PY=python"
if not defined PY (
  echo WARNING: Python missing: earshot skipped. The kit already ships 5 ready sound effects.
  goto :keys
)
if not exist "%ES%\.venv\Scripts\pip.exe" %PY% -m venv "%ES%\.venv" || goto :fail
"%ES%\.venv\Scripts\pip.exe" install -q "%ES%" || goto :fail

:keys
echo 5/5 API keys
if exist "%ROOT%\.env" (
  echo Keys file already exists: %ROOT%\.env
) else if exist "%USERPROFILE%\.growxq\.env" (
  echo Using the older keys file in your user folder, .growxq. Move it to %ROOT%\.env whenever you like.
) else (
  copy "%ROOT%\.env.example" "%ROOT%\.env" >nul
  echo Created %ROOT%\.env. Open it with: notepad .env  and paste your SMALLEST_API_KEY after the = sign.
  echo Never commit it or paste it in chat.
)
git -C "%ROOT%" check-ignore -q .env || echo WARNING: .env is not git-ignored. Do not commit until .gitignore covers it.

echo.
echo Done. Open this folder in Claude Code and type /video followed by your topic.
pause
exit /b 0

:fail
echo.
echo Setup stopped with an error. Read the messages above, fix what they name, then run setup.cmd again.
popd 2>nul
pause
exit /b 1
