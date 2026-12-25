param(
    [switch]$Once,
    [int]$PollSeconds = 3,
    [int]$DebounceSeconds = 5
)

$ErrorActionPreference = "Continue"
$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $repoRoot

$sourceTemplate = Join-Path $repoRoot "index.source.html"
$rootIndex      = Join-Path $repoRoot "index.html"
$distDir        = Join-Path $repoRoot "dist"
$buildTriggers  = @("src", "public", "index.source.html", "tailwind.config.js", "postcss.config.js", "vite.config.js", "package.json")

function Write-Status {
    param([string]$Message, [string]$Color = "Cyan")
    $ts = Get-Date -Format "HH:mm:ss"
    Write-Host "[$ts] $Message" -ForegroundColor $Color
}

function Should-Rebuild {
    param([string[]]$ChangedPaths)
    foreach ($p in $ChangedPaths) {
        foreach ($trigger in $buildTriggers) {
            if ($p -eq $trigger -or $p.StartsWith("$trigger/") -or $p.StartsWith("$trigger\")) {
                return $true
            }
        }
    }
    return $false
}

function Get-DirtySignature {
    $lines = git status --porcelain 2>$null
    if (-not $lines) { return "" }
    return ($lines | Sort-Object) -join "`n"
}

function Get-DirtyPaths {
    $lines = git status --porcelain 2>$null
    $paths = @()
    foreach ($line in $lines) {
        if ($line.Length -ge 4) {
            $path = $line.Substring(3).Trim().Trim('"')
            if ($path -match " -> ") {
                $path = ($path -split " -> ")[-1].Trim('"')
            }
            $paths += $path
        }
    }
    return $paths
}

function Invoke-SyncCycle {
    $dirty = Get-DirtyPaths
    if (-not $dirty -or $dirty.Count -eq 0) {
        return
    }

    Write-Status "Detected changes in $($dirty.Count) file(s): $($dirty -join ', ')" "Yellow"

    if (Should-Rebuild -ChangedPaths $dirty) {
        if (-not (Test-Path $sourceTemplate)) {
            Write-Status "ERROR: Missing index.source.html template. Skipping build." "Red"
            return
        }

        Write-Status "Source change detected. Building /portfolio/ bundle for GitHub Pages..." "Cyan"
        $prevIndexBackup = Join-Path $env:TEMP "portfolio-prev-index-$(Get-Random).html"
        if (Test-Path $rootIndex) {
            Copy-Item $rootIndex $prevIndexBackup -Force
        }

        try {
            Copy-Item $sourceTemplate $rootIndex -Force
            $env:GITHUB_PAGES = "true"
            & npm.cmd run build
            $buildExit = $LASTEXITCODE
            Remove-Item Env:GITHUB_PAGES -ErrorAction SilentlyContinue

            if ($buildExit -ne 0) {
                Write-Status "Build FAILED (exit $buildExit). Restoring previous index.html and skipping push." "Red"
                if (Test-Path $prevIndexBackup) {
                    Copy-Item $prevIndexBackup $rootIndex -Force
                }
                return
            }

            # Remove stale hashed Vite bundles before copying fresh ones
            $rootAssets = Join-Path $repoRoot "assets"
            if (Test-Path $rootAssets) {
                Get-ChildItem -Path (Join-Path $rootAssets "*") -Include "index-*.js", "index-*.css" -File | Remove-Item -Force -ErrorAction SilentlyContinue
            }

            Copy-Item -Recurse -Force (Join-Path $distDir "*") $repoRoot
            $nojekyll = Join-Path $repoRoot "public\.nojekyll"
            if (Test-Path $nojekyll) {
                Copy-Item -Force $nojekyll (Join-Path $repoRoot ".nojekyll")
            }

            Write-Status "Build succeeded and production bundle updated at repo root." "Green"
        } finally {
            Remove-Item Env:GITHUB_PAGES -ErrorAction SilentlyContinue
            Remove-Item $prevIndexBackup -Force -ErrorAction SilentlyContinue
        }
    }

    # Check if there are commits ahead of origin even if working tree clean
    git add -A
    $staged = git diff --cached --name-only 2>$null
    if ($staged) {
        $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
        $summary = ($staged | Select-Object -First 4) -join ", "
        if ($staged.Count -gt 4) { $summary += " (+$($staged.Count - 4) more)" }
        $commitMsg = "Auto-sync ($timestamp): $summary"

        git commit -m $commitMsg
        if ($LASTEXITCODE -ne 0) {
            Write-Status "Git commit failed." "Red"
            return
        }
    }

    $ahead = git rev-list --count origin/master..HEAD 2>$null
    if ($ahead -and [int]$ahead -gt 0) {
        Write-Status "Pushing $ahead commit(s) to GitHub (origin master)..." "Cyan"
        git push origin master
        if ($LASTEXITCODE -eq 0) {
            Write-Status "Synced to GitHub! Live site updates in ~30-60s." "Green"
        } else {
            Write-Status "Git push failed (check internet/auth). Will retry on next change." "Red"
        }
    } else {
        Write-Status "Repository already up to date with origin/master." "DarkGray"
    }
}

if ($Once) {
    Invoke-SyncCycle
    exit 0
}

Write-Host "=========================================================" -ForegroundColor Cyan
Write-Host "  Portfolio Auto-Sync Watcher (Git + GitHub Pages)" -ForegroundColor Cyan
Write-Host "=========================================================" -ForegroundColor Cyan
Write-Status "Watching repo: $repoRoot" "Green"
Write-Status "Poll: ${PollSeconds}s | Debounce: ${DebounceSeconds}s after last edit | Press Ctrl+C to stop." "DarkGray"
Write-Host ""

# Initial sync on startup (commits any pending changes right away)
Invoke-SyncCycle

$lastSig = ""
$lastChangeTime = $null

while ($true) {
    Start-Sleep -Seconds $PollSeconds
    $sig = Get-DirtySignature

    if ($sig) {
        if ($sig -ne $lastSig) {
            $lastSig = $sig
            $lastChangeTime = Get-Date
            Write-Status "Changes detected. Waiting ${DebounceSeconds}s for saves to finish..." "DarkGray"
        } elseif ($lastChangeTime -and (((Get-Date) - $lastChangeTime).TotalSeconds -ge $DebounceSeconds)) {
            Invoke-SyncCycle
            $lastSig = ""
            $lastChangeTime = $null
        }
    } else {
        $lastSig = ""
        $lastChangeTime = $null
    }
}
