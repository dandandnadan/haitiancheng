[CmdletBinding()]
param(
  [string]$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..\..')).Path,
  [string]$OutputDirectory = ''
)

$ErrorActionPreference = 'Stop'
$releaseDate = '2026-08-31'
$validator = Join-Path $PSScriptRoot 'validate-peter-project.ps1'
& $validator -RepoRoot $RepoRoot

if (-not $OutputDirectory) {
  $OutputDirectory = Join-Path (Split-Path -Parent $RepoRoot) 'releases'
}
New-Item -ItemType Directory -Force -Path $OutputDirectory | Out-Null

$themeZip = Join-Path $OutputDirectory "peter-shopify-theme-$releaseDate.zip"
$handoffZip = Join-Path $OutputDirectory "peter-shopify-store-handoff-$releaseDate.zip"
$checksumFile = Join-Path $OutputDirectory 'SHA256SUMS.txt'
foreach ($path in @($themeZip, $handoffZip, $checksumFile)) {
  if (Test-Path -LiteralPath $path) {
    throw "Release output already exists: $path"
  }
}

$systemTempRoot = [IO.Path]::GetFullPath([IO.Path]::GetTempPath())
$stageRoot = Join-Path $systemTempRoot ('peter-shopify-packages-' + [guid]::NewGuid().ToString('N'))
$themeStage = Join-Path $stageRoot 'theme'
$handoffStage = Join-Path $stageRoot 'handoff'
New-Item -ItemType Directory -Path $themeStage, $handoffStage | Out-Null

try {
  $themeSource = Join-Path $RepoRoot 'projects\peter shopiy store\crystal-relief-theme'
  foreach ($name in @('assets', 'config', 'layout', 'locales', 'sections', 'snippets', 'templates')) {
    Copy-Item -LiteralPath (Join-Path $themeSource $name) -Destination (Join-Path $themeStage $name) -Recurse
  }

  $handoffProjects = Join-Path $handoffStage 'projects'
  $handoffSkills = Join-Path $handoffStage 'skill'
  New-Item -ItemType Directory -Path $handoffProjects, $handoffSkills | Out-Null
  Copy-Item -LiteralPath (Join-Path $RepoRoot 'projects\peter shopiy store') -Destination (Join-Path $handoffProjects 'peter shopiy store') -Recurse
  Copy-Item -LiteralPath (Join-Path $RepoRoot 'skill\peter shopify skill') -Destination (Join-Path $handoffSkills 'peter shopify skill') -Recurse

  Compress-Archive -Path (Join-Path $themeStage '*') -DestinationPath $themeZip -CompressionLevel Optimal
  Compress-Archive -Path (Join-Path $handoffStage '*') -DestinationPath $handoffZip -CompressionLevel Optimal

  $hashLines = Get-FileHash -Algorithm SHA256 -LiteralPath $themeZip, $handoffZip |
    ForEach-Object { "$($_.Hash.ToLowerInvariant())  $(Split-Path -Leaf $_.Path)" }
  Set-Content -LiteralPath $checksumFile -Value $hashLines -Encoding utf8
}
finally {
  $resolvedStage = [IO.Path]::GetFullPath($stageRoot)
  if ($resolvedStage.StartsWith($systemTempRoot, [StringComparison]::OrdinalIgnoreCase) -and (Test-Path -LiteralPath $resolvedStage)) {
    Remove-Item -LiteralPath $resolvedStage -Recurse -Force
  }
}

Get-Item -LiteralPath $themeZip, $handoffZip, $checksumFile | Select-Object Name, Length
