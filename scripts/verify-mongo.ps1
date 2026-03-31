$ErrorActionPreference = 'Continue'

Write-Host '[Mongo Check] Verifying MongoDB service and replica set...'

try {
  $svc = Get-Service MongoDB -ErrorAction Stop
  Write-Host "[Mongo Check] Service status: $($svc.Status)"
} catch {
  Write-Host '[Mongo Check] MongoDB service not found. Install/start MongoDB first.'
  exit 1
}

try {
  $port = Test-NetConnection 127.0.0.1 -Port 27017 -WarningAction SilentlyContinue
  Write-Host "[Mongo Check] Port 27017 reachable: $($port.TcpTestSucceeded)"
} catch {
  Write-Host '[Mongo Check] Could not test port 27017.'
}

$mongoShell = Get-Command mongosh -ErrorAction SilentlyContinue
$mongoShellPath = $null
if ($mongoShell) {
  $mongoShellPath = $mongoShell.Source
} else {
  $fallback = "$env:LOCALAPPDATA\Programs\mongosh\mongosh.exe"
  if (Test-Path $fallback) {
    $mongoShellPath = $fallback
    Write-Host "[Mongo Check] mongosh found via fallback path: $mongoShellPath"
  } else {
    Write-Host '[Mongo Check] mongosh not found in PATH. Install MongoDB Shell to verify replica set state.'
    exit 0
  }
}

try {
  $rawStatus = & $mongoShellPath --quiet --eval "try { rs.status().set } catch(e) { 'NO_REPLICA_SET' }"
  $status = ($rawStatus | Select-Object -Last 1).ToString().Trim()
  if ($status -eq 'NO_REPLICA_SET') {
    Write-Host '[Mongo Check] Replica set is NOT initialized.'
    Write-Host '[Mongo Check] Enable in mongod.cfg and run rs.initiate(...)'
  } else {
    Write-Host "[Mongo Check] Replica set detected: $status"
  }
} catch {
  Write-Host '[Mongo Check] Could not read replica set status from mongosh.'
}
