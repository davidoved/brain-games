npm run build 2>&1 | Tee-Object -FilePath build-output.log
$exitCode = $LASTEXITCODE
Write-Host "BUILD_EXIT:$exitCode"
