$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$projectRoot = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$libraryRoot = Join-Path $projectRoot 'public/images/library'
$outputRoot = Join-Path $projectRoot 'public/images/home'
$catalog = Get-Content -LiteralPath (Join-Path $libraryRoot 'manifest.json') -Raw | ConvertFrom-Json
$selection = @(
  @{ file='hero-lavender-night.jpg'; source='heartpunch-lavenderfield-night'; width=1600; height=900; quality=86 },
  @{ file='hero-lavender-night-small.jpg'; source='heartpunch-lavenderfield-night'; width=768; height=432; quality=82 },
  @{ file='avatar-forest.jpg'; source='lambert-deep-woods'; width=256; height=256; quality=88 },
  @{ file='post-request-trail.jpg'; source='heartpunch-mountainpath-sunrise'; width=800; height=450; quality=84 },
  @{ file='post-mock-meadow.jpg'; source='heartpunch-flowermeadow-dawn'; width=800; height=450; quality=84 },
  @{ file='post-react-forest.jpg'; source='heartpunch-forestpath-day'; width=800; height=450; quality=84 },
  @{ file='post-api-clearing.jpg'; source='heartpunch-clearing-bluebrightlights'; width=800; height=450; quality=84 },
  @{ file='post-database-lavender.jpg'; source='heartpunch-lavenderfield-day'; width=800; height=450; quality=84 },
  @{ file='post-ui-hillside.jpg'; source='heartpunch-hillside-day'; width=800; height=450; quality=84 },
  @{ file='topic-full-stack.jpg'; source='lambert-forest-meadow'; width=720; height=450; quality=86 },
  @{ file='topic-learning.jpg'; source='lambert-open-meadow'; width=720; height=450; quality=86 }
)

New-Item -ItemType Directory -Path $outputRoot -Force | Out-Null
$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$records = @()

foreach ($item in $selection) {
  $original = $catalog.images | Where-Object { $_.id -eq $item.source }
  if (-not $original -or $original.license -ne 'CC0-1.0') { throw "Missing CC0 source: $($item.source)" }
  $inputFile = [System.IO.Path]::GetFullPath((Join-Path (Join-Path $projectRoot 'public') $original.path.TrimStart('/')))
  if (-not $inputFile.StartsWith($libraryRoot + [System.IO.Path]::DirectorySeparatorChar)) { throw 'Source escapes image library' }

  $inputImage = [System.Drawing.Image]::FromFile($inputFile)
  $bitmap = [System.Drawing.Bitmap]::new($item.width, $item.height)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $scale = [math]::Max($item.width / $inputImage.Width, $item.height / $inputImage.Height)
  $cropWidth = $item.width / $scale
  $cropHeight = $item.height / $scale
  $crop = [System.Drawing.RectangleF]::new(($inputImage.Width-$cropWidth)/2, ($inputImage.Height-$cropHeight)/2, $cropWidth, $cropHeight)
  $graphics.DrawImage($inputImage, [System.Drawing.RectangleF]::new(0,0,$item.width,$item.height), $crop, [System.Drawing.GraphicsUnit]::Pixel)
  $parameters = [System.Drawing.Imaging.EncoderParameters]::new(1)
  $parameters.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new([System.Drawing.Imaging.Encoder]::Quality, [long]$item.quality)
  $outputFile = Join-Path $outputRoot $item.file
  $bitmap.Save($outputFile, $jpegCodec, $parameters)
  $parameters.Dispose()
  $graphics.Dispose()
  $bitmap.Dispose()
  $inputImage.Dispose()

  $records += [pscustomobject][ordered]@{
    path = '/images/home/' + $item.file
    originalId = $original.id
    originalPath = $original.path
    author = $original.author
    source = $original.source
    license = $original.license
    licenseUrl = $original.licenseUrl
    nonAiEvidence = $original.nonAiEvidence
    processing = 'Center crop, resize and JPEG encoding with System.Drawing; no generative AI.'
    width = $item.width
    height = $item.height
    bytes = (Get-Item -LiteralPath $outputFile).Length
  }
}

ConvertTo-Json -InputObject $records -Depth 5 | Set-Content -LiteralPath (Join-Path $outputRoot 'sources.json') -Encoding utf8
$records | Select-Object path,width,height,bytes | Format-Table -AutoSize
