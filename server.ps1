# Trey Visai local server - uses only Windows PowerShell (no Python needed)
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 8000
$l = New-Object System.Net.HttpListener
while ($true) {
  try { $l = New-Object System.Net.HttpListener; $l.Prefixes.Add("http://localhost:$port/"); $l.Start(); break }
  catch { $port++; if ($port -gt 8010) { Write-Host "No free port found."; Read-Host "Press Enter"; exit } }
}
$url = "http://localhost:$port/index.html"
Write-Host ""
Write-Host "  Trey Visai is running at $url" -ForegroundColor Green
Write-Host "  Keep this window open. Close it to stop the site."
if ($port -ne 8000) { Write-Host "  NOTE: port $port is used. Add http://localhost:$port/** in Supabase > Authentication > URL Configuration." -ForegroundColor Yellow }
Start-Process $url
$types = @{ ".html"="text/html; charset=utf-8"; ".js"="text/javascript; charset=utf-8"; ".css"="text/css"; ".json"="application/json";
  ".png"="image/png"; ".jpg"="image/jpeg"; ".svg"="image/svg+xml"; ".ico"="image/x-icon"; ".mp3"="audio/mpeg"; ".md"="text/plain; charset=utf-8" }
while ($l.IsListening) {
  try {
    $c = $l.GetContext(); $p = [Uri]::UnescapeDataString($c.Request.Url.AbsolutePath).TrimStart('/')
    if ($p -eq "") { $p = "index.html" }
    $f = [IO.Path]::GetFullPath((Join-Path $root $p))
    if ($f.StartsWith($root) -and (Test-Path $f -PathType Leaf)) {
      $b = [IO.File]::ReadAllBytes($f); $e = [IO.Path]::GetExtension($f).ToLower()
      $c.Response.ContentType = $(if ($types[$e]) { $types[$e] } else { "application/octet-stream" })
      $c.Response.Headers.Add("Cache-Control","no-store")
      $c.Response.OutputStream.Write($b, 0, $b.Length)
    } else { $c.Response.StatusCode = 404 }
    $c.Response.Close()
  } catch { }
}
