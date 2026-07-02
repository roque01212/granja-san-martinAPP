param([string]$OutputDirectory = "backups")
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$destinationRoot = Join-Path $root $OutputDirectory
New-Item -ItemType Directory -Force -Path $destinationRoot | Out-Null
$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$destination = Join-Path $destinationRoot "granja-san-martin-$stamp.sql"
Push-Location $root
try { npx supabase db dump --linked --file $destination } finally { Pop-Location }
Write-Host "Respaldo creado en $destination"
