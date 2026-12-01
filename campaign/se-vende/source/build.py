import base64,re,sys,pathlib
S=pathlib.Path(sys.argv[1])
src=(S/'se-vende.src.html').read_text()
def rep(m):
    b=base64.b64encode((S/'img'/(m.group(1)+'.jpg')).read_bytes()).decode()
    return 'data:image/jpeg;base64,'+b
out=re.sub(r'\{\{IMG:(\w+)\}\}',rep,src)
(S/'se-vende.html').write_text(out)
print(len(out))
