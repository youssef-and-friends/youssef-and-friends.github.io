Add-Type -AssemblyName System.Drawing
$out = Join-Path $PSScriptRoot 'pwa\icons'

function New-Icon([int]$size, [string]$file, [bool]$maskable, [bool]$rounded) {
  $bmp = New-Object System.Drawing.Bitmap $size, $size
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = 'AntiAlias'
  $g.TextRenderingHint = 'AntiAliasGridFit'
  $g.Clear([System.Drawing.Color]::Transparent)
  $rect = New-Object System.Drawing.RectangleF 0, 0, $size, $size
  $c1 = [System.Drawing.Color]::FromArgb(255, 61, 107, 255)
  $c2 = [System.Drawing.Color]::FromArgb(255, 139, 92, 246)
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush $rect, $c1, $c2, 45
  if ($rounded) {
    $r = [int]($size * 0.22)
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $path.AddArc(0, 0, $r * 2, $r * 2, 180, 90)
    $path.AddArc($size - $r * 2, 0, $r * 2, $r * 2, 270, 90)
    $path.AddArc($size - $r * 2, $size - $r * 2, $r * 2, $r * 2, 0, 90)
    $path.AddArc(0, $size - $r * 2, $r * 2, $r * 2, 90, 90)
    $path.CloseFigure()
    $g.FillPath($brush, $path)
  } else {
    $g.FillRectangle($brush, $rect)
  }
  # soft sun circle, top-right
  $sun = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 255, 200, 61))
  $k = if ($maskable) { 0.78 } else { 1.0 }
  $off = $size * (1 - $k) / 2
  $sd = $size * 0.2 * $k
  $g.FillEllipse($sun, $off + $size * 0.66 * $k, $off + $size * 0.1 * $k, $sd, $sd)
  # main Arabic name
  $white = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::White)
  $fmt = New-Object System.Drawing.StringFormat
  $fmt.Alignment = 'Center'; $fmt.LineAlignment = 'Center'
  $fmt.FormatFlags = [System.Drawing.StringFormatFlags]::DirectionRightToLeft
  $f1 = New-Object System.Drawing.Font 'Segoe UI', ([single]($size * 0.30 * $k)), ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel)
  $r1 = New-Object System.Drawing.RectangleF $off, ($off + $size * 0.16 * $k), ($size * $k), ($size * 0.5 * $k)
  $g.DrawString([string][char]0x064A + [char]0x0648 + [char]0x0633 + [char]0x0641, $f1, $white, $r1, $fmt)
  # "& Friends" line
  $fmt2 = New-Object System.Drawing.StringFormat
  $fmt2.Alignment = 'Center'; $fmt2.LineAlignment = 'Center'
  $f2 = New-Object System.Drawing.Font 'Segoe UI', ([single]($size * 0.105 * $k)), ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel)
  $r2 = New-Object System.Drawing.RectangleF $off, ($off + $size * 0.64 * $k), ($size * $k), ($size * 0.2 * $k)
  $g.DrawString('& Friends', $f2, $white, $r2, $fmt2)
  $bmp.Save((Join-Path $out $file), [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose()
}
New-Icon 192 'icon-192.png' $false $true
New-Icon 512 'icon-512.png' $false $true
New-Icon 512 'icon-maskable-512.png' $true $false
New-Icon 180 'apple-touch-icon.png' $false $false
Get-ChildItem $out | Select-Object Name, Length
