# EchoFix: compares the plugin list of two Vencord builds.
#
# Vencord keeps every plugin inside a single renderer.js, so installing a build
# that was compiled without some plugin deletes that plugin from the client.
# This prints the names that would be lost and exits 1 so the installer can stop
# before touching anything.
#
# Exit codes: 0 = nothing would be lost, 1 = plugins would be lost.

param(
    [Parameter(Mandatory = $true)][string]$Old,
    [Parameter(Mandatory = $true)][string]$New
)

$ErrorActionPreference = 'Stop'

# A plugin definition is { name: "<Name>", description: "...", tags|authors: ... }
# while a settings option continues with type/inputType/options/predicate, so the
# token after the description is what separates them. Matching on it keeps the
# check independent of the plugin name's case (userplugins like "camRecord").
$pattern = 'name:"([^"]{1,40})",description:"(?:[^"\\]|\\.)*",(tags|authors|settings|patches|dependencies|userPlugin):'

function Get-Plugins([string]$path) {
    $set = New-Object 'System.Collections.Generic.HashSet[string]'
    if (-not (Test-Path -LiteralPath $path)) { return , $set }
    try {
        $src = [IO.File]::ReadAllText($path)
    } catch {
        return , $set
    }
    foreach ($m in ([regex]$pattern).Matches($src)) {
        [void]$set.Add($m.Groups[1].Value)
    }
    return , $set
}

$oldSet = Get-Plugins $Old
$newSet = Get-Plugins $New

# nothing to compare: fresh install, or an unreadable file
if ($oldSet.Count -eq 0) { exit 0 }

$lost = New-Object 'System.Collections.Generic.List[string]'
foreach ($p in $oldSet) {
    if (-not $newSet.Contains($p)) { $lost.Add($p) }
}

if ($lost.Count -eq 0) { exit 0 }

$lost | Sort-Object
exit 1
