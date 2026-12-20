for sc in s*.ts; do
  echo
  echo "======= $sc ========"
  node $sc
done