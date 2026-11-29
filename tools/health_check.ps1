param(
    [string]$Root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
)

$ErrorActionPreference = 'Stop'
$checks = New-Object System.Collections.Generic.List[object]

function Add-Check {
    param([string]$Name, [bool]$Pass, [string]$Detail)
    $checks.Add([PSCustomObject]@{
        Result = if ($Pass) { 'PASS' } else { 'FAIL' }
        Check = $Name
        Detail = $Detail
    })
}

$requiredDirs = @(
    'docs',
    'knowledge\products',
    'knowledge\methodologies',
    'knowledge\quality-rules',
    'workflows',
    'templates',
    'workspace\_template',
    'admin',
    'tools',
    'examples'
)

$requiredFiles = @(
    'README.md',
    'README.zh-CN.md',
    'AGENTS.md',
    'LICENSE',
    '.gitignore',
    'requirements.txt',
    'docs\architecture.md',
    'docs\getting-started.md',
    'docs\workflow.md',
    'knowledge\products\README.md',
    'knowledge\methodologies\short-form-overlay.md',
    'knowledge\methodologies\regular-commerce-copy.md',
    'knowledge\quality-rules\quality-checklist.md',
    'templates\product-profile.md',
    'templates\current-task.md',
    'tools\export_word.py',
    'tools\identity.ps1',
    'tools\generate_diagram.py'
)

foreach ($dir in $requiredDirs) {
    $path = Join-Path $Root $dir
    Add-Check "Directory: $dir" (Test-Path -LiteralPath $path -PathType Container) $path
}

foreach ($file in $requiredFiles) {
    $path = Join-Path $Root $file
    Add-Check "File: $file" (Test-Path -LiteralPath $path -PathType Leaf) $path
}

$agentRules = Get-Content -LiteralPath (Join-Path $Root 'AGENTS.md') -Raw -Encoding UTF8
Add-Check 'Agent rules include fact checking' ($agentRules.Contains('Never invent missing')) 'Product facts must come from approved sources.'
Add-Check 'Agent rules prohibit moderation evasion' ($agentRules.Contains('Do not help evade moderation')) 'Compliance means changing the published meaning, not hiding wording.'

$ignore = Get-Content -LiteralPath (Join-Path $Root '.gitignore') -Raw -Encoding UTF8
Add-Check 'Local identity is ignored' ($ignore.Contains('workspace/_local/')) 'Machine identity records must stay local.'
Add-Check 'Draft files are ignored' ($ignore.Contains('workspace/*/drafts/*')) 'Contributor drafts must not be published by default.'

$example = Join-Path $Root 'examples\demo-product\product-profile.md'
Add-Check 'Synthetic product example exists' (Test-Path -LiteralPath $example -PathType Leaf) $example

$checks | Format-Table -AutoSize
if ($checks.Result -contains 'FAIL') {
    exit 1
}
exit 0
