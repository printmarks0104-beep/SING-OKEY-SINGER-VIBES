import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { Script } from 'node:vm';
import { createHash } from 'node:crypto';
function publishOriginal() {
  const source = readFileSync('original.html','utf8');
  let html = source;
  function replaceOnce(from,to) {
    const first=html.indexOf(from);
    if(first<0 || html.indexOf(from,first+from.length)>=0) throw new Error('Expected unique source marker: '+from.slice(0,100));
    html=html.replace(from,()=>to);
  }
  const hashes = text=>[...text.matchAll(/data:image\/[^;]+;base64,[A-Za-z0-9+/=]+/g)].map(x=>createHash('sha256').update(x[0]).digest('hex'));
  replaceOnce('<script src="https://cdn.tailwindcss.com/3.4.17"></script>','<link rel="stylesheet" href="/landing.css" />');
  replaceOnce('<script src="https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js"></script>','<script src="/vendor/lucide.min.js"></script>');
  const configBlock=html.match(/<script>\s*tailwind\.config\s*=\s*([\s\S]*?);\s*<\/script>/);
  if(!configBlock) throw new Error('Original Tailwind theme not found');
  replaceOnce(configBlock[0],'');
  replaceOnce('<span>Official Android Release · v1.0.2</span>','<span>Official Android Releases</span>');
  replaceOnce('class="font-display font-bold text-white text-xl">v1.0.2</span>','class="font-display font-bold text-white text-xl">Latest release</span>');
  replaceOnce('https://github.com/printmarks0104-beep/SING-OKEY-SINGER-VIBES/releases/tag/v1.0.2','https://github.com/printmarks0104-beep/SING-OKEY-SINGER-VIBES/releases');
  replaceOnce('<span>Download v1.0.2</span>','<span>View official releases</span>');
  replaceOnce("fallbackTag: 'v1.0.2'","fallbackTag: 'Latest release'");
  replaceOnce('get tagUrl() { return `${this.releasesUrl}/tag/${this.fallbackTag}`; },','get tagUrl() { return this.releasesUrl; },');
  replaceOnce('const res = await fetch(RELEASE_CONFIG.apiReleasesUrl, {','const res = await fetch("/api/releases", {');
  const begin=html.indexOf('        if (res.ok) {',html.indexOf('(async function loadOfficialRelease()'));
  const end=html.indexOf('    })();',begin);
  if(begin<0||end<0)throw new Error('Release lookup markers missing');
  html=html.slice(0,begin)+`        if (!res.ok) throw new Error('Release service unavailable');
        const result = await res.json();
        const version = typeof result.version === 'string' ? result.version : '';
        const release = version ? {tag_name:version, published_at:result.publishedAt, body:result.releaseNotes, prerelease:false, html_url:RELEASE_CONFIG.releasesUrl} : null;
        let apk = null;
        if (result.status === 'verified' && release && result.apk && typeof result.apk.downloadUrl === 'string') {
          const url = new URL(result.apk.downloadUrl);
          const prefix = '/' + RELEASE_CONFIG.owner + '/' + RELEASE_CONFIG.repo + '/releases/download/';
          if (url.protocol === 'https:' && url.hostname === 'github.com' && !url.username && !url.password && !url.port && url.pathname.toLowerCase().startsWith(prefix.toLowerCase()) && /customer/i.test(result.apk.name) && !RELEASE_CONFIG.excludedApk.some(rx=>rx.test(result.apk.name))) {
            apk = {name:result.apk.name,size:result.apk.size,browser_download_url:url.href};
          }
        }
        renderReleaseCard(release,apk, result.message || 'Visit the official releases page to view available customer APKs.');
      } catch {
        renderReleaseCard(null,null,'The release service is temporarily unavailable. Visit the official releases page.');
      }
`+html.slice(end);
  replaceOnce("const ver = release?.tag_name ? escapeHtml(release.tag_name) : RELEASE_CONFIG.fallbackTag;","const ver = release?.tag_name ? escapeHtml(release.tag_name) : RELEASE_CONFIG.fallbackTag;\n        if (pill) pill.textContent = release?.tag_name ? 'Official release · ' + release.tag_name : 'Official Android releases';");
  replaceOnce('<span>Open Release ${ver}</span>','<span>View official release</span>');
  html=html.replaceAll('latest verified Android APK','latest eligible customer Android APK').replaceAll('verified SING’OKEY Android APK','official SING’OKEY Android APK').replaceAll('latest verified stable Android APK','latest stable customer Android APK').replaceAll('newest verified Android build','newest eligible customer Android build');
  if(hashes(source).length!==11 || JSON.stringify(hashes(source))!==JSON.stringify(hashes(html)))throw new Error('Original images changed');
  for(const id of ['soft-aurora-canvas','hero-mic-parallax','home','features','experience','screenshots','download','faq'])if(!html.includes('id="'+id+'"'))throw new Error('Missing design element: '+id);
  for (const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Script(match[1]);
  if(process.argv.includes('--check')) {console.log('Original HTML source checks passed; all 11 images preserved.'); return;}
  rmSync('out',{recursive:true,force:true});
  cpSync('public','out',{recursive:true});
  mkdirSync('out/vendor',{recursive:true});
  copyFileSync('node_modules/lucide/dist/umd/lucide.min.js','out/vendor/lucide.min.js');
  writeFileSync('out/index.html',html);
  writeFileSync('out/robots.txt','User-agent: *\nAllow: /\nSitemap: https://singokey.pages.dev/sitemap.xml\n');
  writeFileSync('out/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://singokey.pages.dev/</loc></url></urlset>');
  mkdirSync('.build-original',{recursive:true});
  writeFileSync('.build-original/tailwind.cjs','module.exports = {...('+configBlock[1]+'), content: ["./out/index.html"]};\n');
  writeFileSync('.build-original/input.css','@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
  execFileSync(process.execPath,['node_modules/tailwindcss/lib/cli.js','--config','.build-original/tailwind.cjs','--input','.build-original/input.css','--output','out/landing.css','--minify'],{stdio:'inherit'});
  rmSync('.build-original',{recursive:true,force:true});
  console.log('Original HTML deployed: all 11 embedded images preserved; JavaScript syntax checks passed.');
}
publishOriginal();
