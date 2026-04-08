param(
    [switch]$RebuildFrontend
)

$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
$backendRoot = Join-Path $projectRoot "backend"
$frontendRoot = Join-Path $projectRoot "frontend"
$runtimeRoot = Join-Path $projectRoot "runtime"
$logsRoot = Join-Path $runtimeRoot "logs"
$backendPidPath = Join-Path $runtimeRoot "backend.pid"
$frontendPidPath = Join-Path $runtimeRoot "frontend.pid"
$backendLogPath = Join-Path $logsRoot "backend.out.log"
$backendErrorLogPath = Join-Path $logsRoot "backend.err.log"
$frontendLogPath = Join-Path $logsRoot "frontend.out.log"
$frontendErrorLogPath = Join-Path $logsRoot "frontend.err.log"

New-Item -ItemType Directory -Force -Path $runtimeRoot | Out-Null
New-Item -ItemType Directory -Force -Path $logsRoot | Out-Null

function Stop-TrackedProcess {
    param([string]$PidFile)

    if (Test-Path $PidFile) {
        $pidValue = (Get-Content $PidFile -ErrorAction SilentlyContinue | Select-Object -First 1)
        if ($pidValue) {
            $process = Get-Process -Id ([int]$pidValue) -ErrorAction SilentlyContinue
            if ($process) {
                Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue
            }
        }
        Remove-Item $PidFile -Force -ErrorAction SilentlyContinue
    }
}

function Wait-ForHttp {
    param(
        [string]$Url,
        [int]$TimeoutSeconds = 60
    )

    $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
    while ((Get-Date) -lt $deadline) {
        try {
            $response = Invoke-WebRequest -UseBasicParsing -Uri $Url -TimeoutSec 5
            if ($response.StatusCode -ge 200 -and $response.StatusCode -lt 500) {
                return $true
            }
        } catch {
            Start-Sleep -Seconds 2
        }
    }

    return $false
}

Write-Output "Preparing database..."
Push-Location $backendRoot
try {
    python seed.py
} finally {
    Pop-Location
}

if ($RebuildFrontend) {
    Write-Output "Building frontend..."
    Push-Location $frontendRoot
    try {
        npm.cmd run build
    } finally {
        Pop-Location
    }
}

Write-Output "Stopping old app processes if they exist..."
Stop-TrackedProcess -PidFile $backendPidPath
Stop-TrackedProcess -PidFile $frontendPidPath

Write-Output "Starting backend..."
$backendProcess = Start-Process `
    -FilePath "python" `
    -ArgumentList "run.py" `
    -WorkingDirectory $backendRoot `
    -RedirectStandardOutput $backendLogPath `
    -RedirectStandardError $backendErrorLogPath `
    -WindowStyle Hidden `
    -PassThru
$backendProcess.Id | Set-Content $backendPidPath

if (-not (Wait-ForHttp -Url "http://127.0.0.1:5000/api/health" -TimeoutSeconds 60)) {
    throw "Backend did not become ready. Check $backendLogPath"
}

Write-Output "Starting frontend..."
$frontendProcess = Start-Process `
    -FilePath "npm.cmd" `
    -ArgumentList "run", "dev", "--", "--host", "0.0.0.0" `
    -WorkingDirectory $frontendRoot `
    -RedirectStandardOutput $frontendLogPath `
    -RedirectStandardError $frontendErrorLogPath `
    -WindowStyle Hidden `
    -PassThru
$frontendProcess.Id | Set-Content $frontendPidPath

if (-not (Wait-ForHttp -Url "http://127.0.0.1:5173" -TimeoutSeconds 60)) {
    throw "Frontend did not become ready. Check $frontendLogPath"
}

Start-Process "http://127.0.0.1:5173"

Write-Output ""
Write-Output "Application is running."
Write-Output "Frontend: http://127.0.0.1:5173"
Write-Output "Backend:  http://127.0.0.1:5000/api/health"
Write-Output "Logs:     $logsRoot"
