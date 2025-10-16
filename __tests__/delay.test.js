import delay from '../functions/delay/1.0';

describe('Dekay', () => {
  const input = {
    ms: 1000,
  };

  test('Delay for 1000 ms', async () => {
    const before = Date.now();
    await delay(input);
    const after = Date.now();
    const executionTime = after - before;

    // allow small timing differences due to system variations
    expect(executionTime).toBeGreaterThanOrEqual(1000);
    expect(executionTime).toBeLessThan(1100);
  });
});
