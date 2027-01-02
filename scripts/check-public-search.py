"""Read-only public checks. Ordinary client, not evidence of verified crawler traffic."""
import sys, re, subprocess
from pathlib import Path
from urllib.robotparser import RobotFileParser
from tempfile import TemporaryDirectory

site = "https://nixiafabric.com"
def get(path):
    with TemporaryDirectory() as folder:
        h = Path(folder)/'headers'
        body = subprocess.check_output(['curl','-fsS','--max-time','20','-A','Mozilla/5.0 (compatible; NixiaPublicCheck/1.0; +https://nixiafabric.com/)', '-D',str(h),site+path]).decode()
        headers=h.read_text()
        if not re.search(r'^HTTP/\S+ 200\b',headers,re.M) or re.search(r'^(?:cf-mitigated:.*challenge|x-robots-tag:.*(?:noindex|nosnippet|\bnone\b))',headers,re.I|re.M):
            raise RuntimeError("Check HTTP response for "+path)
        return body

def rules(raw):
    # Merge repeated wildcard groups before parsing Cloudflare and origin directives.
    lines = [x.split('#')[0].strip() for x in raw.splitlines()]
    robot = RobotFileParser()
    groups = {'*':[], 'oai-searchbot':[]}
    agents=[]
    started=False
    for line in lines:
        k,sep,v=line.partition(':')
        k=k.strip().lower()
        if k=='user-agent':
            if started: agents=[]
            agents.append(v.strip().lower())
            started=False
        elif k in ('allow','disallow') and sep:
            started=True
            for name in groups:
                if name in agents: groups[name].append((k,v.strip()))
    entries=groups['oai-searchbot'] or groups['*']
    if not entries or not any(x==('allow','/') for x in entries):
        raise ValueError('Review crawler directives')
    if any('*' in p or '$' in p for _,p in entries):
        raise ValueError('Review wildcard paths manually')
    robot.parse(['User-agent: *']+[k+': '+p for k,p in sorted(entries,key=lambda t:(-len(t[1]),t[0]))])
    return robot

live='--live' in sys.argv
raw=get('/robots.txt') if live else Path('dist/robots.txt').read_text()
robot=rules(raw)
for private in ['/monitor','/api/analytics','/cdn-cgi/l/email-protection']:
    if robot.can_fetch('OAI-SearchBot',private): raise ValueError(private)
paths=re.findall(r'<loc>https://nixiafabric.com([^<]+)</loc>',(get('/sitemap-0.xml') if live else Path('dist/sitemap-0.xml').read_text()))
blocked=[p for p in paths if not robot.can_fetch('OAI-SearchBot',p)]
if not paths or blocked: raise ValueError(('Check sitemap',blocked))
print('OAI-SearchBot rules:',len(paths),'sitemap paths allowed, three excluded paths checked',flush=True)
if live:
    for p,needle in [('/', 'Wholesale Foil Fabric Supplier'),('/factory/','Guangzhou'),('/sample-policy/','swatches'),('/applications/dancewear-fabric-supplier/','plan-mode'),('/products/iridescent-laser-hot-stamping-stretch-ice-silk/','H2013120107')]:
        body=get(p)
        if needle not in body or re.search(r'<meta[^>]+(?:noindex|nosnippet)',body,re.I): raise ValueError(p)
        print('200',p,needle,flush=True)
