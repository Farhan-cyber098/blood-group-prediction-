$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
$runtimeRoot = Join-Path $projectRoot "runtime"
$backendPidPath = Join-Path $runtimeRoot "backend.pid"
$frontendPidPath = Join-Path $runtimeRoot "frontend.pid"

function Stop-TrackedProcess {
    param([string]$PidFile, [string]$Name)

    if (-not (Test-Path $PidFile)) {
        Write-Output "$Name is not running."
        return
    }

    $pidValue = (Get-Content $PidFile -ErrorAction SilentlyContinue | Select-Object -First 1)
    if ($pidValue) {
        $process = Get-Process -Id ([int]$pidValue) -ErrorAction SilentlyContinue
        if ($process) {
            Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue
            Write-Output "$Name stopped."
        } else {
            Write-Output "$Name PID file existed, but process was already gone."
        }
    }

    Remove-Item $PidFile -Force -ErrorAction SilentlyContinue
}

Stop-TrackedProcess -PidFile $backendPidPath -Name "Backend"
Stop-TrackedProcess -PidFile $frontendPidPath -Name "Frontend"
