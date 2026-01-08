const INTAKE_ENDPOINT = import.meta.env.VITE_INTAKE_API_URL || '/api/intake/lead';

export async function sendIntakeLead(payload) {
  try {
    await fetch(INTAKE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.error('Intake lead submission failed', error);
  }
}
