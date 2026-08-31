[CmdletBinding()]
param(
  [string]$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..\..')).Path,
  [string]$BaseRef = 'main'
)

$ErrorActionPreference = 'Stop'
$projectRelative = 'projects\peter shopiy store'
$skillRelative = 'skill\peter shopify skill'
$projectRoot = Join-Path $RepoRoot $projectRelative
$skillRoot = Join-Path $RepoRoot $skillRelative
$themeRoot = Join-Path $projectRoot 'crystal-relief-theme'
$safeRepoRoot = [IO.Path]::GetFullPath($RepoRoot).Replace('\', '/')

$required = @(
  (Join-Path $projectRoot 'README.md'),
  (Join-Path $projectRoot 'PROJECT_REQUIREMENTS.md'),
  (Join-Path $projectRoot 'PROJECT_IA.md'),
  (Join-Path $projectRoot 'UI_DESIGN_WORKFLOW.md'),
  (Join-Path $projectRoot 'SKILL_INDEX.md'),
  (Join-Path $projectRoot 'DESIGN_SYSTEM.md'),
  (Join-Path $skillRoot 'README.md'),
  (Join-Path $skillRoot 'creating-rilavere-product-media\SKILL.md'),
  (Join-Path $skillRoot 'creating-rilavere-shopify-listings\SKILL.md')
)
$required += @('assets', 'config', 'layout', 'locales', 'sections', 'snippets', 'templates', 'tests') |
  ForEach-Object { Join-Path $themeRoot $_ }

$missing = $required | Where-Object { -not (Test-Path -LiteralPath $_) }
if ($missing) {
  throw "Missing required paths:`n$($missing -join "`n")"
}

$bannedNames = @('.git', '.worktrees', '.impeccable', 'tmp', '.tmp', 'output', 'outputs', 'node_modules')
$banned = Get-ChildItem -LiteralPath $projectRoot, $skillRoot -Force -Recurse |
  Where-Object Name -In $bannedNames
if ($banned) {
  throw "Banned paths found:`n$($banned.FullName -join "`n")"
}

$standaloneMediaExtensions = @('.jpg', '.jpeg', '.png', '.webp', '.gif', '.mp4', '.mov', '.heic', '.zip', '.7z', '.rar', '.pdf', '.doc', '.docx')
$standaloneMedia = Get-ChildItem -LiteralPath $projectRoot, $skillRoot -File -Recurse | Where-Object {
  $_.Extension.ToLowerInvariant() -in $standaloneMediaExtensions -and
  -not $_.FullName.StartsWith((Join-Path $themeRoot 'assets'), [StringComparison]::OrdinalIgnoreCase) -and
  -not $_.FullName.StartsWith($skillRoot, [StringComparison]::OrdinalIgnoreCase)
}
if ($standaloneMedia) {
  throw "Standalone media found:`n$($standaloneMedia.FullName -join "`n")"
}

$textFiles = Get-ChildItem -LiteralPath $projectRoot, $skillRoot -File -Recurse |
  Where-Object Extension -In @('.md', '.liquid', '.json', '.js', '.mjs', '.css', '.yml', '.yaml', '.ps1', '.txt', '.svg')
$absolutePathHits = $textFiles | Select-String -Pattern '[A-Za-z]:\\Users\\' -CaseSensitive:$false
if ($absolutePathHits) {
  throw "Local absolute paths found:`n$($absolutePathHits -join "`n")"
}

$secretPatterns = @(
  '-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----',
  'ghp_[A-Za-z0-9]{30,}',
  'github_pat_[A-Za-z0-9_]{40,}',
  'AKIA[0-9A-Z]{16}',
  'shpat_[A-Fa-f0-9]{20,}',
  'sk-[A-Za-z0-9_-]{20,}'
)
foreach ($pattern in $secretPatterns) {
  $hits = $textFiles | Select-String -Pattern $pattern
  if ($hits) {
    throw "Sensitive value pattern found:`n$($hits -join "`n")"
  }
}

$skillEntries = @(
  (Join-Path $skillRoot 'creating-rilavere-product-media\SKILL.md'),
  (Join-Path $skillRoot 'creating-rilavere-shopify-listings\SKILL.md')
)
foreach ($entry in $skillEntries) {
  $content = Get-Content -Raw -LiteralPath $entry
  $matches = [regex]::Matches($content, '\[[^\]]+\]\(([^)]+)\)')
  foreach ($match in $matches) {
    $link = $match.Groups[1].Value.Split('#')[0]
    if (-not $link -or $link -match '^(https?://|mailto:)') {
      continue
    }
    $resolved = Join-Path (Split-Path -Parent $entry) $link
    if (-not (Test-Path -LiteralPath $resolved)) {
      throw "Broken Skill link in $entry`: $link"
    }
  }
}

$changed = git -c "safe.directory=$safeRepoRoot" -C $RepoRoot diff --name-only "$BaseRef...HEAD"
if ($LASTEXITCODE -ne 0) {
  throw "Unable to compare branch with $BaseRef"
}
$outsideScope = $changed | Where-Object {
  $_ -notlike 'projects/peter shopiy store/*' -and
  $_ -notlike 'skill/peter shopify skill/*'
}
if ($outsideScope) {
  throw "Changes outside approved scope:`n$($outsideScope -join "`n")"
}

$testFiles = Get-ChildItem -LiteralPath (Join-Path $themeRoot 'tests') -Filter '*.test.mjs' -File
if (-not $testFiles) {
  throw 'No Node theme tests found'
}
node --test $testFiles.FullName
if ($LASTEXITCODE -ne 0) {
  throw 'Node theme tests failed'
}

$shopifyCommand = Get-Command shopify -ErrorAction Stop
& $shopifyCommand.Source theme check --path $themeRoot
if ($LASTEXITCODE -ne 0) {
  throw 'Shopify Theme Check failed'
}

Write-Output 'Peter project validation passed.'
