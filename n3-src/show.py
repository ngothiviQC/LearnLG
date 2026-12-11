import json,sys
sys.stdout.reconfigure(encoding='utf-8')
P=json.load(open(sys.argv[1],encoding='utf-8'))
for pi in map(int,sys.argv[2:]):
    print('=== page',pi)
    for l in P[pi-1]: print(l['size'],l['color'],l['t'])
