$ErrorActionPreference = 'Stop'

$validator = Join-Path $PSScriptRoot '..\validate-peter-project.ps1'
if (-not (Test-Path -LiteralPath $validator)) {
  throw 'Expected validate-peter-project.ps1 to exist'
}

& $validator
if ($LASTEXITCODE -ne 0) {
  throw 'Peter project validator returned a non-zero exit code'
}
