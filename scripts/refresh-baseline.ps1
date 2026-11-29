param([string]$Workbook = (Join-Path $PSScriptRoot '../../docs/Copy of my quiz (Responses).xlsx'))
$ErrorActionPreference = 'Stop'
$OutputEncoding = [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)
& (Join-Path $PSScriptRoot 'read-workbook.ps1') -Workbook $Workbook | node (Join-Path $PSScriptRoot 'update-survey-baseline.mjs')
if ($LASTEXITCODE -ne 0) { throw 'Survey reference update failed.' }
