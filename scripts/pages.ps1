$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot/..
$previous=$env:NEXT_PUBLIC_BASE_PATH
try {
 $env:NEXT_PUBLIC_BASE_PATH='/mobina-goli'
 npm.cmd run build
 if($LASTEXITCODE -ne 0){exit $LASTEXITCODE}
} finally {$env:NEXT_PUBLIC_BASE_PATH=$previous}