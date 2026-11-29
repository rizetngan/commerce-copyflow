param(
    [ValidateSet('Get', 'Bind', 'Switch')]
    [string]$Action = 'Get',
    [string]$ContributorName,
    [switch]$ConfirmSwitch,
    [string]$Root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
)

$ErrorActionPreference = 'Stop'

function Get-MachineId {
    $id = $env:COMPUTERNAME
    if ([string]::IsNullOrWhiteSpace($id)) {
        $id = (& hostname)
    }
    if ([string]::IsNullOrWhiteSpace($id)) {
        throw 'Unable to determine the local machine identifier.'
    }
    return $id.Trim().ToUpperInvariant()
}

function Read-Identity {
    param([string]$Path)
    if (-not (Test-Path -LiteralPath $Path -PathType Leaf)) {
        return $null
    }
    $record = Get-Content -LiteralPath $Path -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($record.machine_id -ne (Get-MachineId)) {
        throw 'The local identity record does not match this machine.'
    }
    return $record
}

if ($Action -in @('Bind', 'Switch')) {
    if ([string]::IsNullOrWhiteSpace($ContributorName)) {
        throw 'Bind or Switch requires -ContributorName.'
    }
    $ContributorName = $ContributorName.Trim()
    if ($ContributorName -notmatch '^[\w][\w .-]{0,39}$') {
        throw 'Contributor name may contain letters, digits, spaces, dots, underscores, and hyphens only.'
    }
}

$machineId = Get-MachineId
$localRoot = Join-Path $Root 'workspace\_local\identities'
$identityPath = Join-Path $localRoot ($machineId + '.json')
$existing = Read-Identity -Path $identityPath

if ($Action -eq 'Get') {
    if ($null -eq $existing) {
        [PSCustomObject]@{ Bound = $false; MachineId = $machineId; Contributor = ''; Message = 'This machine is not bound.' }
        exit 2
    }
    [PSCustomObject]@{ Bound = $true; MachineId = $machineId; Contributor = $existing.contributor; Message = 'Local contributor identity found.' }
    exit 0
}

if ($Action -eq 'Bind' -and $null -ne $existing -and $existing.contributor -ne $ContributorName) {
    throw "This machine is already bound to '$($existing.contributor)'. Use Switch after confirming the change."
}

if ($Action -eq 'Switch' -and -not $ConfirmSwitch) {
    throw 'Switch requires -ConfirmSwitch after the user has explicitly confirmed the identity change.'
}

$workspace = Join-Path (Join-Path $Root 'workspace') $ContributorName
$subDirs = @('methods', 'drafts', 'deliverables', 'archive')
New-Item -ItemType Directory -Force -Path $workspace | Out-Null
foreach ($name in $subDirs) {
    New-Item -ItemType Directory -Force -Path (Join-Path $workspace $name) | Out-Null
}

$taskPath = Join-Path $workspace 'current-task.md'
if (-not (Test-Path -LiteralPath $taskPath -PathType Leaf)) {
    Copy-Item -LiteralPath (Join-Path $Root 'templates\current-task.md') -Destination $taskPath
}

New-Item -ItemType Directory -Force -Path $localRoot | Out-Null
$record = [ordered]@{
    machine_id = $machineId
    contributor = $ContributorName
    updated = (Get-Date -Format 'yyyy-MM-dd')
}
$json = $record | ConvertTo-Json
[IO.File]::WriteAllText($identityPath, $json + [Environment]::NewLine, [Text.UTF8Encoding]::new($false))

[PSCustomObject]@{ Bound = $true; MachineId = $machineId; Contributor = $ContributorName; IdentityPath = $identityPath; Message = 'Local contributor workspace bound.' }
