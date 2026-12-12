from pathlib import Path
import sys
root=Path(__file__).resolve().parents[2]
here=Path(__file__).resolve().parent
names=['avalanche-rescue', 'water-tower', 'ball-fire-rescue', 'water-valve-rescue']
parts=['stage.js', 'rules.js', 'board.js', 'effects.js', 'snow-water.js', 'fire-valves.js', 'controls.js']
engine=''.join((here/p).read_text(encoding='utf8') for p in parts)
for n in names:
    html=root/n/'index.html'
    s=html.read_text(encoding='utf8')
    a=s.index('// Portrait design space,')
    b=s.index('\n})();\n</script>\n<!-- jj-finish:start -->',a)
    updated=(s[:a]+engine+s[b:]).encode('utf8')
    if len(updated)>=5000000:
        raise ValueError(n+' exceeds budget')
    if '--check' in sys.argv:
        if updated!=html.read_bytes():
            raise ValueError(n+' needs a rebuild')
    elif updated!=html.read_bytes():
        html.write_bytes(updated)
    print(n,len(updated))
