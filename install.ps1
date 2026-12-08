# @author SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist
$ErrorActionPreference = "Stop"
$RepoUrl = "https://github.com/sufarwee/prompt-distill.git"
$TmpDir = Join-Path $env:TEMP ("pdistill-" + [guid]::NewGuid().ToString())

try {
    if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
        Write-Error "Requires git to clone prompt-distill."
        exit 1
    }
    git clone --depth 1 $RepoUrl $TmpDir | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "Failed to clone $RepoUrl" }
    if (Get-Command node -ErrorAction SilentlyContinue) {
        node "$TmpDir\bin\install.js" $args
    } elseif (Get-Command python -ErrorAction SilentlyContinue) {
        python "$TmpDir\src\pdistill_skill\install.py" $args
    } else {
        Write-Error "Requires Node.js or Python."
    }
} finally {
    if (Test-Path $TmpDir) { Remove-Item -Recurse -Force $TmpDir }
}
