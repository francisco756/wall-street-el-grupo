# Genera la imagen de vista previa (sitio/img/og.jpg) a partir de herramientas/og-imagen.html
# usando Microsoft Edge sin ventana. Uso:  powershell -File herramientas/generar-og.ps1
$raiz = Split-Path -Parent $PSScriptRoot
$html = Join-Path $PSScriptRoot 'og-imagen.html'
$png  = Join-Path $env:TEMP 'og-wall-street.png'
$jpg  = Join-Path $raiz 'sitio\img\og.jpg'

$edge = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw 'No se encontró Microsoft Edge.' }

$url = 'file:///' + ($html -replace '\\', '/')
& $edge --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=8000 "--screenshot=$png" $url | Out-Null
Start-Sleep -Milliseconds 500
if (-not (Test-Path $png)) { throw 'Edge no generó la captura.' }

Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile($png)
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$params = New-Object System.Drawing.Imaging.EncoderParameters 1
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality, [long]88)
$img.Save($jpg, $codec, $params)
"{0}x{1} -> {2} ({3:N0} KB)" -f $img.Width, $img.Height, $jpg, ((Get-Item $jpg).Length / 1KB)
$img.Dispose()
Remove-Item $png
