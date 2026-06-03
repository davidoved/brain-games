$content = Get-Content 'c:\Users\shopr\Desktop\schultetable\src\pages\BlogPage.jsx' -Encoding UTF8
$dataLines = $content[3..3070]
$dataLines[0] = 'export const posts = ['
$dataLines | Set-Content 'c:\Users\shopr\Desktop\schultetable\src\data\blogPosts.js' -Encoding UTF8
Write-Host "Done extracting $($dataLines.Count) lines"
