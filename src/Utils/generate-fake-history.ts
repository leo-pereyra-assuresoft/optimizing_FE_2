export function generateFakeHistory(query: string, salt: number) {
  const results: string[] = []
  for (let i = 0; i < 280; i++) {
    const row: number[] = []
    for (let j = 0; j < 35; j++) {
      row.push(Math.sin((i + 1) * (j + 2) + salt + query.length) * 9973)
    }
    results.push(row.join(' | '))
  }
  return results
}