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

**Transpile TS to JS**

```bash
npx -p typescript tsc
```

Made with no AI
