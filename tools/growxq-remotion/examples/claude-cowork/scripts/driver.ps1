# Long-running take driver: node-free. Usage: powershell -File driver.ps1 <takeName> <outDir> <cmdDir>
param($name,$outDir,$cmdDir)
. "$PSScriptRoot\rec-tools.ps1"
New-Item -ItemType Directory -Force $cmdDir | Out-Null

Start-Take $name $outDir
"ready" | Set-Content "$cmdDir\ready.txt"
$n=1
while ($true) {
  $f = Join-Path $cmdDir ("{0:000}.ps1" -f $n)
  if (Test-Path "$cmdDir\stop.txt") { break }
  if (Test-Path $f) {
    try { . $f; "ok" | Set-Content "$f.done" } catch { "ERR $_" | Set-Content "$f.done" }
    $n++
  } else { Start-Sleep -Milliseconds 100 }
}
Stop-Take
"stopped" | Set-Content "$cmdDir\stopped.txt"
