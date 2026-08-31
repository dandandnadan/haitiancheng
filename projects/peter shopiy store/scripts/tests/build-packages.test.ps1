$ErrorActionPreference = 'Stop'

$builder = Join-Path $PSScriptRoot '..\build-packages.ps1'
if (-not (Test-Path -LiteralPath $builder)) {
  throw 'Expected build-packages.ps1 to exist'
}

$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..\..\..')).Path
$systemTempRoot = [IO.Path]::GetFullPath([IO.Path]::GetTempPath())
$outputDirectory = Join-Path $systemTempRoot ('peter-shopify-package-test-' + [guid]::NewGuid().ToString('N'))

try {
  & $builder -RepoRoot $repoRoot -OutputDirectory $outputDirectory

  $themeZip = Join-Path $outputDirectory 'peter-shopify-theme-2026-08-31.zip'
  $handoffZip = Join-Path $outputDirectory 'peter-shopify-store-handoff-2026-08-31.zip'
  $checksumFile = Join-Path $outputDirectory 'SHA256SUMS.txt'
  foreach ($path in @($themeZip, $handoffZip, $checksumFile)) {
    if (-not (Test-Path -LiteralPath $path)) {
      throw "Expected package output: $path"
    }
  }

  Add-Type -AssemblyName System.IO.Compression.FileSystem
  $themeArchive = [IO.Compression.ZipFile]::OpenRead($themeZip)
  try {
    $roots = $themeArchive.Entries | ForEach-Object { $_.FullName.Split('/')[0] } | Sort-Object -Unique
    $expected = @('assets', 'config', 'layout', 'locales', 'sections', 'snippets', 'templates')
    if ($expected | Where-Object { $_ -notin $roots }) {
      throw 'Theme package is missing a required root directory'
    }
  }
  finally {
    $themeArchive.Dispose()
  }

  $handoffArchive = [IO.Compression.ZipFile]::OpenRead($handoffZip)
  try {
    $outsideScope = $handoffArchive.Entries.FullName | Where-Object {
      $_ -and $_ -notlike 'projects/peter shopiy store/*' -and $_ -notlike 'skill/peter shopify skill/*'
    }
    if ($outsideScope) {
      throw "Handoff package has outside-scope entries: $($outsideScope -join ', ')"
    }
  }
  finally {
    $handoffArchive.Dispose()
  }
}
finally {
  $resolvedOutput = [IO.Path]::GetFullPath($outputDirectory)
  if ($resolvedOutput.StartsWith($systemTempRoot, [StringComparison]::OrdinalIgnoreCase) -and (Test-Path -LiteralPath $resolvedOutput)) {
    Remove-Item -LiteralPath $resolvedOutput -Recurse -Force
  }
}
