param([Parameter(Mandatory=$true)][string]$Workbook)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)
Add-Type -AssemblyName System.IO.Compression.FileSystem
$archive = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $Workbook))
function Read-ArchiveXml($name) {
  $entry = $archive.GetEntry($name)
  if (-not $entry) { throw "Missing workbook entry: $name" }
  $reader = [System.IO.StreamReader]::new($entry.Open())
  try { return [xml]$reader.ReadToEnd() } finally { $reader.Dispose() }
}
try {
  $strings = @((Read-ArchiveXml 'xl/sharedStrings.xml').sst.si | ForEach-Object { $_.InnerText })
  $sheet = Read-ArchiveXml 'xl/worksheets/sheet1.xml'
  $rows = @($sheet.worksheet.sheetData.row | ForEach-Object {
    $row = @{}
    foreach ($cell in $_.c) {
      $column = $cell.r -replace '\d', ''
      $row[$column] = if ($cell.t -eq 's') { $strings[[int]$cell.v] } elseif ($cell.t -eq 'inlineStr') { $cell.is.InnerText } else { $cell.v }
    }
    $row
  })
  ConvertTo-Json -InputObject $rows -Depth 4 -Compress
} finally { $archive.Dispose() }
