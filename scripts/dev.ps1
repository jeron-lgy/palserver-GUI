param(
  [ValidateSet('install', 'start', 'build', 'lint', 'test', 'check', 'package')]
  [string]$Command = 'start',
  [string]$Proxy = 'http://127.0.0.1:7897'
)

$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$nodeVersion = (Get-Content -LiteralPath (Join-Path $repoRoot '.nvmrc') -Raw).Trim()
$nodeRoot = Join-Path $repoRoot ".tools/node-v$nodeVersion-win-x64"
$nodeExe = Join-Path $nodeRoot 'node.exe'
$npmCmd = Join-Path $nodeRoot 'npm.cmd'

if (-not (Test-Path -LiteralPath $nodeExe)) {
  throw "Missing portable Node.js $nodeVersion in $nodeRoot"
}

$env:Path = "$nodeRoot;$env:Path"
$env:HTTP_PROXY = $Proxy
$env:HTTPS_PROXY = $Proxy
$env:ELECTRON_GET_USE_PROXY = '1'

$python311 = Get-Command python -ErrorAction SilentlyContinue
if ($python311 -and (& $python311.Source -c 'import sys; print(sys.version_info[:2] == (3, 11))' 2>$null) -eq 'True') {
  $env:npm_config_python = $python311.Source
}

Push-Location $repoRoot
try {
  & $nodeExe --version
  & $npmCmd --version

  switch ($Command) {
    'install' { & $npmCmd ci }
    'start' { & $npmCmd run start }
    'build' { & $npmCmd run build }
    'lint' { & $npmCmd run lint }
    'test' { & $npmCmd test -- --runInBand }
    'check' { & $npmCmd run check }
    'package' { & $npmCmd run package }
  }

  if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
  }
} finally {
  Pop-Location
}
