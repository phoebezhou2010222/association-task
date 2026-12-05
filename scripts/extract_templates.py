"""Regenerate sequenceTemplates.js from the three supplied original MAT files.
Usage: python scripts/extract_templates.py /path/to/data
Requires scipy, numpy and pandas. No source response data are exported.
"""
import collections, json, pathlib, sys
import numpy as np
import pandas as pd
from scipy.io import loadmat
source=pathlib.Path(sys.argv[1])
banks={'practice':set(),'prefix':set(),'tail':set(),'prefix6':set(),'tail6':set()}
for i in [1,3,5]:
    a=loadmat(source/f'Expe{i}.mat')['expe_data']
    df=pd.DataFrame(a[:,:8],columns=['subject','block','ns','time','stim','image','folder','iter'])
    for n,k in [(2,'practice'),(5,'prefix'),(6,'prefix6')]:
        for _,g in df[df.ns==n].groupby(['subject','block']):
            g=g.sort_values('time'); L=n*9; s=g.stim.to_numpy()[:L]
            assert len(s)==L and len(set(s))==n and set(collections.Counter(s).values())=={9}
            assert np.array_equal(g.time.to_numpy()[:L],np.arange(1,L+1))
            banks[k].add(tuple(map(int,pd.factorize(s)[0])))
            if n in (5,6):
                tail_key='tail' if n==5 else 'tail6'
                for j in range(L-3*n+1):
                    seg=s[j:j+3*n]
                    if len(set(seg))==n and set(collections.Counter(seg).values())=={3}:
                        banks[tail_key].add(tuple(map(int,pd.factorize(seg)[0])))
banks={k:sorted(v) for k,v in banks.items()}
out=pathlib.Path(__file__).resolve().parents[1]/'sequenceTemplates.js'
out.write_text('/* Abstract stimulus orders extracted from supplied Expe1/3/5; no responses or participant identifiers. See README. */\nconst RLWM_TEMPLATES = '+json.dumps(banks,separators=(',',':'))+';\nif(typeof module!=="undefined")module.exports=RLWM_TEMPLATES;\n')
print({k:len(v) for k,v in banks.items()})
