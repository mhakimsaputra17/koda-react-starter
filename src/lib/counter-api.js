/**
 * Mock counter API. Mensimulasikan network call yang return nilai awal.
 */

/**
 * Mensimulasikan fetch nilai awal counter dari remote config.
 * @returns {Promise<number>}
 */
export async function fetchInitialValueApi() {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return 42;
}
