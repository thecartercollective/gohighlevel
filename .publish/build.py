import re,base64,json,os,sys

SRC='/home/user/gohighlevel/phase-a'
OUT='/home/user/gohighlevel/.publish'
URLS=json.load(open(f'{OUT}/urls.json')) if os.path.exists(f'{OUT}/urls.json') else {}

fonts={}
for f in os.listdir(f'{SRC}/assets/fonts'):
    if f.endswith('.woff2'):
        fonts[f]=base64.b64encode(open(f'{SRC}/assets/fonts/{f}','rb').read()).decode()

for name in ['index.html','checkout.html','thank-you.html']:
    s=open(f'{SRC}/{name}',encoding='utf-8').read()

    title=re.search(r'<title>(.*?)</title>',s,re.S).group(1)
    style=re.search(r'<style>(.*?)</style>',s,re.S).group(1)
    body=re.search(r'<body>(.*?)</body>',s,re.S).group(1)

    # fonts must be inline, the artifact sandbox blocks requests to other files
    for fn,b64 in fonts.items():
        style=style.replace(f"url('assets/fonts/{fn}') format('woff2')",
                            f"url(data:font/woff2;base64,{b64}) format('woff2')")
    assert 'assets/fonts' not in style, name

    # point the cross page links at the hosted addresses once we know them
    for page,url in URLS.items():
        body=body.replace(f'"{page}"',f'"{url}"').replace(f"'{page}'",f"'{url}'")

    out=f'<title>{title}</title>\n<style>\n{style}\n</style>\n{body}\n'
    open(f'{OUT}/{name}','w',encoding='utf-8').write(out)
    print(name, f'{len(out)/1024/1024:.2f} MB',
          'links:', 'resolved' if URLS else 'pending')

# The hosted preview runs in a sandbox that cannot save files, and .ics is not a
# saveable type there anyway. The real file downloads a valid .ics on a normal
# server and in GoHighLevel, so rather than leave a button that looks broken,
# the preview copy explains itself when clicked.
NOTE = """
<script>
(function(){
  if(typeof window.claude!=='object'||window.claude===null){return;}
  var btn=document.getElementById('calBtn');
  if(!btn){return;}
  var note=document.createElement('p');
  note.textContent='Heads up, this preview is hosted in a sandbox that cannot save files. '
    +'On the real page the same button downloads a calendar file for September 16 to 18.';
  note.style.cssText='margin:1.4rem auto 0;max-width:46ch;font-size:.86rem;line-height:1.6;'
    +'color:rgba(0,0,0,.66);border:1px dashed #FF0090;border-radius:12px;padding:.85rem 1rem;'
    +'background:rgba(242,90,146,.06);display:none;';
  btn.parentNode.parentNode.insertBefore(note,btn.parentNode.nextSibling);
  btn.addEventListener('click',function(){note.style.display='block';});
})();
</script>
"""
import io
p=f'{OUT}/thank-you.html'
s=open(p,encoding='utf-8').read()
open(p,'w',encoding='utf-8').write(s+NOTE)
print('preview note appended to thank-you.html')
