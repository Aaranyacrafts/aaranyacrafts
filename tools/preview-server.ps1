# Local preview server for the Aaranya Crafts website (Windows, no installs needed).
# Run: double-click "Preview website.bat" in the main folder, then open http://localhost:8080
param([int]$Port = 8080)
$root = Split-Path -Parent $PSScriptRoot
$types = @{
  '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'; '.yml' = 'text/yaml; charset=utf-8'; '.svg' = 'image/svg+xml'
  '.jpg' = 'image/jpeg'; '.jpeg' = 'image/jpeg'; '.png' = 'image/png'; '.webp' = 'image/webp'; '.ico' = 'image/x-icon'
  '.txt' = 'text/plain; charset=utf-8'; '.xml' = 'application/xml'; '.pdf' = 'application/pdf'
}
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Aaranya Crafts preview running at http://localhost:$Port  (close this window to stop)"
while ($listener.IsListening) {
  $ctx = $listener.GetContext(); $res = $ctx.Response
  try {
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
    if ($path.EndsWith('/')) { $path += 'index.html' }
    $file = [IO.Path]::GetFullPath((Join-Path $root $path.TrimStart('/')))
    if (-not $file.StartsWith($root)) { $res.StatusCode = 403; $res.Close(); continue }
    if (-not (Test-Path $file -PathType Leaf) -and (Test-Path "$file.html" -PathType Leaf)) { $file = "$file.html" }
    if (Test-Path $file -PathType Leaf) {
      $ext = [IO.Path]::GetExtension($file).ToLower()
      $res.ContentType = $(if ($types[$ext]) { $types[$ext] } else { 'application/octet-stream' })
      $res.Headers.Add('Cache-Control', 'no-cache')
      $bytes = [IO.File]::ReadAllBytes($file)
    } else {
      $res.StatusCode = 404; $res.ContentType = 'text/html; charset=utf-8'
      $bytes = [IO.File]::ReadAllBytes((Join-Path $root '404.html'))
    }
    $res.OutputStream.Write($bytes, 0, $bytes.Length)
  } catch { $res.StatusCode = 500 }
  $res.Close()
}
