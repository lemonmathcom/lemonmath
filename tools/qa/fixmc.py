import re,sys,hashlib
# Đổi chỗ hai phương án thì MỌI chữ A–D chỉ phương án trong lời giải thích phải đổi theo, kể cả chữ
# đứng đầu câu, sau dấu chấm phẩy, trong "Ở B: …" (bản trước 23/12/2026 bỏ sót, làm sai khoảng 110 câu).
# Không đụng chữ trong công thức $...$; chữ "A" là mạo từ tiếng Anh ("A cube has …") thì giữ nguyên.
VERB=r'(?:is|and|or|to|has|uses|used|gives|comes|forgets|takes|adds|counts|swaps|only|ignores|multiplies|divides|misses|would|mixes|leaves|treats|reverses|confuses|results|corresponds|subtracts|stops|was|fails|does|keeps|puts|gets|drops|mistakes|squares|needs|equals|assumes|cannot|can|holds|lacks|inverts|also|just|includes|omits|doubles|halves|rounds|reads|skips|repeats|writes|shows|satisfies|contains|lies|differs|computes|finds|works|applies|cancels|changes|makes|moves|places|reports|finishes|chooses|picks|thinks|compares|joins|says|names|describes)'
REF=re.compile(r"(?<![\w$])([A-D])(?![\w'’$])")
def relabel(line, perm, en):
    out=[]
    for k,part in enumerate(re.split(r'(\$\$.*?\$\$|\$.*?\$)',line)):
        if k%2: out.append(part); continue
        def f(m):
            if m.group(1)=='A' and re.match(r' [a-z]',part[m.end():]) and en and not re.match(' '+VERB+r'\b',part[m.end():]) and (m.start()==0 or re.search(r'[.:?!;]\s*$',part[:m.start()])): return 'A'
            return perm.get(m.group(1),m.group(1))
        out.append(REF.sub(f,part))
    return ''.join(out)
def process(text, targets=None, en=False):
    lines=text.split('\n'); out=[]; i=0; qi=0; used=[]
    # find quiz block
    in_quiz=False
    while i<len(lines):
        l=lines[i]
        if l.startswith(':::quiz'): in_quiz=True
        elif in_quiz and l.strip()==':::': in_quiz=False
        if in_quiz and re.match(r'^::mc(\s+(NB|TH|VD|VDC))?\s*$', l.strip()):
            blk=[l]; i+=1
            while i<len(lines) and not (lines[i].startswith('::') and lines[i].strip()!='' and not lines[i].startswith('::key')) and lines[i].strip()!=':::':
                blk.append(lines[i]); i+=1
            # blk: ::mc, stem lines, options, ::key X, expl
            opt_idx=[k for k,x in enumerate(blk) if re.match(r'^[A-D]\. ',x)]
            key_idx=[k for k,x in enumerate(blk) if x.startswith('::key')][0]
            key=blk[key_idx].split()[1]
            letters='ABCD'[:len(opt_idx)]
            tgt=targets[qi] if targets else key
            if tgt not in letters: tgt=key
            perm={c:c for c in letters}
            if tgt!=key: perm[key]=tgt; perm[tgt]=key
            used.append(tgt); qi+=1
            texts={x[0]:x[3:] for x in (blk[k] for k in opt_idx)}
            for k in opt_idx:
                L=blk[k][0]; src=[s for s in letters if perm[s]==L][0]
                blk[k]=L+'. '+texts[src]
            blk[key_idx]='::key '+perm[key]
            for k in range(key_idx+1,len(blk)):
                blk[k]=relabel(blk[k],perm,en)
            out+=blk; continue
        out.append(l); i+=1
    return '\n'.join(out), used
def nmc(t): return len(re.findall(r'^::mc(?:[ \t]+(?:NB|TH|VD|VDC))?[ \t]*$',t,re.M))
for en,vi in zip(sys.argv[1::2],sys.argv[2::2]):
    te=open(en).read(); tv=open(vi).read()
    n=nmc(te); assert n==nmc(tv),(en,'số câu khác')
    seed=int(hashlib.md5(en.encode()).hexdigest(),16)
    base=['A','B','C','D']; r=seed%4; order=base[r:]+base[:r]
    targets=[order[k%4] for k in range(n)]
    ne,ue=process(te,targets,True); nv,uv=process(tv,targets)
    open(en,'w').write(ne); open(vi,'w').write(nv); print(en.split('/')[-1],ue)
