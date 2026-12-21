# Study Case Codelines

This repo is made for codelines registration

You need node v22.18+ to run theese study cases with ts version

**Run All Study Cases**

```bash
bash ./run_all.sh # run js version
# or ts version
for sc in ts/s*.ts; do
  echo
  echo "======= $sc ========"
  node $sc
done
```

**Run All Study Cases with Edge Case**

```bash
npm test # or pnpm test
# or
node --test js/study-case.js
```

**Transpile TS to JS**

```bash
npx -p typescript tsc
```

**Dev**

```bash
pnpm i # to make sure node test not found shut
```

Made with no AI
