# Tiny local web server: no installs needed. Usage: powershell -File tools\serve.ps1 [-Port 5600] [-NoBrowser]
param([int]$Port = 5600, [switch]$NoBrowser)
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path.TrimEnd('\')
$types = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.svg'='image/svg+xml'; '.png'='image/png'; '.jpg'='image/jpeg'; '.webp'='image/webp'; '.woff2'='font/woff2'; '.txt'='text/plain' }
$server = New-Object System.Net.HttpListener
$server.Prefixes.Add("http://localhost:$Port/")
try { $server.Start() } catch { Write-Host "Port $Port is busy. Try: powershell -ExecutionPolicy Bypass -File tools\serve.ps1 -Port 5601"; exit 1 }
Write-Host "BrainGenie is running at http://localhost:$Port  (close this window or press Ctrl+C to stop)"
if (-not $NoBrowser) { Start-Process "http://localhost:$Port/" }
while ($server.IsListening) {
  $task = $server.GetContextAsync()
  while (-not $task.Wait(200)) { }
  $c = $task.Result
  try {
    $path = [Uri]::UnescapeDataString($c.Request.Url.AbsolutePath).TrimStart('/')
    if ($path -eq '' ) { $path = 'index.html' }
    $file = [IO.Path]::GetFullPath((Join-Path $root $path))
    $hidden = $path -match '(^|[\\/])\.'
    if (-not $hidden -and $file.StartsWith($root + '\') -and (Test-Path $file -PathType Leaf)) {
      $bytes = [IO.File]::ReadAllBytes($file)
      $t = $types[[IO.Path]::GetExtension($file).ToLower()]
      if ($t) { $c.Response.ContentType = $t }
      $c.Response.Headers.Add('Cache-Control', 'no-cache')
    } else { $c.Response.StatusCode = 404; $bytes = [Text.Encoding]::UTF8.GetBytes('Not found') }
    $c.Response.ContentLength64 = $bytes.Length
    if ($c.Request.HttpMethod -ne 'HEAD') { $c.Response.OutputStream.Write($bytes, 0, $bytes.Length) }
  } catch { } finally { try { $c.Response.Close() } catch { } }
}
