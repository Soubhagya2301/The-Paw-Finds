# PowerShell helper to back up the MongoDB database defined in server/.env (mongooseURL).
# Requires `mongodump` to be installed and on your PATH.

$envPath = Join-Path $PSScriptRoot "..\.env"
if (-not (Test-Path $envPath)) {
    Write-Error "Cannot find .env at $envPath"
    exit 1
}

$match = Select-String -Path $envPath -Pattern "mongooseURL\s*=\s*(.+)" | Select-Object -First 1
if (-not $match) {
    Write-Error "mongooseURL not found in .env"
    exit 1
}

$uri = $match.Matches[0].Groups[1].Value.Trim()
if (-not $uri) {
    Write-Error "mongooseURL is empty"
    exit 1
}

$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$destRoot = Join-Path $PSScriptRoot "..\backups"
$dest = Join-Path $destRoot $timestamp

New-Item -ItemType Directory -Force -Path $dest | Out-Null

Write-Host "Backing up MongoDB to $dest"
& mongodump --uri $uri --out $dest

if ($LASTEXITCODE -eq 0) {
    Write-Host "Backup completed."
} else {
    Write-Error "Backup failed with exit code $LASTEXITCODE."
    exit $LASTEXITCODE
}
