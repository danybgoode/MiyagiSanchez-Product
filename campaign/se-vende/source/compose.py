import pathlib, sys
S = pathlib.Path(sys.argv[1])
old = (S / 'se-vende.v2.src.html').read_text().split('\n')
L = lambda a, b: '\n'.join(old[a - 1:b])  # 1-indexed inclusive
P = lambda n: (S / 'parts' / n).read_text()

head = '''<title>Se Vende</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Caveat+Brush&family=Instrument+Sans:wght@400;500;600;700&family=Permanent+Marker&display=swap">
<style>
/* Layout: a street walk. Concrete ground, field notes from Marketplace, then one material (the market cartulina)
   with every card filterable by what people sell, then the Puesto tier as a working brief. Signs keep fixed street
   colours in both themes. */'''

css = L(9, 156) + '\n' + P('extra.css') + '\n' + L(238, 298) + '\n</style>\n'

old_ads = L(562, 622)
for a, b in [
    ("{id:'mudanza',style:'cartulina',hero:true,line:'Mudanza'", "{id:'mudanza',style:'cartulina',hero:true,line:'Casa y mudanza'"),
    ("{id:'bici',style:'cartulina',isNew:true,line:'Mudanza'", "{id:'bici',style:'cartulina',line:'Deportes'"),
    ("aud:'Broad 25–50, cycling and fitness interests'", "aud:'Broad 25–50, cycling interests'"),
    ("{id:'banco',style:'cartulina',isNew:true,line:'Comisión'", "{id:'banco',style:'cartulina',line:'Tu Puesto'"),
    ("{id:'amigo',style:'cartulina',isNew:true,line:'Comisión'", "{id:'amigo',style:'cartulina',line:'Tu Puesto'"),
    ("{id:'cuesta',style:'cartulina',isNew:true,", "{id:'cuesta',style:'cartulina',"),
    ("{id:'hotwheels',style:'cartulina',", "{id:'hotwheels',style:'cartulina',retired:true,"),
    ("{id:'tcg',style:'cartulina',", "{id:'tcg',style:'cartulina',retired:true,"),
    ("{id:'repisa',style:'cartulina',", "{id:'repisa',style:'cartulina',retired:true,"),
]:
    assert a in old_ads, a
    old_ads = old_ads.replace(a, b)
old_ads = old_ads.rstrip().rstrip(',')

script = '\n'.join([
    '<script>',
    'const PHOTOS={fiel:"{{IMG:fiel}}",sandia:"{{IMG:sandia}}",suegra:"{{IMG:suegra}}"};',
    L(546, 546),
    'const STREET={cart:[',
    L(550, 552).rstrip().rstrip(',').rstrip(']'),
    ']};',
    '/* ---------- the cartulinas you already had (copy unchanged; sticker now says tarjeta) ---------- */',
    'const OLD_ADS=[', old_ads, '];',
    P('newads.js'),
    L(689, 701),
    P('app.js'),
    P('final.js'),
    P('mock.js'),
    "document.addEventListener('click',e=>{if(e.target.closest('a[href^=\"#ad-\"]')&&cur!=='Todo')fb.firstChild.click()});",
    L(873, 9999).replace('move money to the winning material', 'move money to the winning cards').replace('(mudanza and collectors)', '(rentals and mudanza)'),
])
out = head + '\n' + css + '\n' + P('body.html') + '\n' + script
(S / 'se-vende.src.html').write_text(out)
print(len(out))
