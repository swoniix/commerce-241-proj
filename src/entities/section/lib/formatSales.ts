export function formatSales(salesCnt: number): string {

  if (salesCnt < 1000) {
    return `${salesCnt}`
  }
  if (salesCnt < 1000000) {
    const thousands = Math.floor(salesCnt / 1000);
    return `${thousands}K+`;
  }
  const millions = Math.floor(salesCnt / 1_000_000);
  return `${millions}M+`;
}