$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot/..
$repo=(Get-Location).Path
$out=Join-Path $repo 'pages-out'
if((git remote get-url origin) -ne 'https://github.com/hamidrbi/mobina-goli.git'){throw 'Unexpected remote'}
if(!(Test-Path (Join-Path $out 'index.html')) -or !(Test-Path (Join-Path $out '.nojekyll'))){throw 'Static export is incomplete'}
$parent=((git ls-remote origin refs/heads/gh-pages)-split '\s+')[0]
if(!$parent){throw 'Pages branch not found'}
$env:GIT_INDEX_FILE=Join-Path $env:TEMP ('mobina-pages-'+[guid]::NewGuid().ToString()+'.index')
Push-Location $out
try{
 git -c core.autocrlf=false --git-dir="$repo/.git" --work-tree="$out" add -f -A -- .
 if($LASTEXITCODE -ne 0){throw 'Static staging failed'}
 $tree=git --git-dir="$repo/.git" write-tree
 $commit=git --git-dir="$repo/.git" commit-tree $tree -p $parent -m 'Publish verified Mobina Goli export'
 git --git-dir="$repo/.git" push origin "$($commit):refs/heads/gh-pages"
 if($LASTEXITCODE -ne 0){throw 'Pages push failed'}
 Write-Output "Publication $commit"
}finally{Pop-Location;if(Test-Path -LiteralPath $env:GIT_INDEX_FILE){Remove-Item -LiteralPath $env:GIT_INDEX_FILE};Remove-Item Env:GIT_INDEX_FILE}