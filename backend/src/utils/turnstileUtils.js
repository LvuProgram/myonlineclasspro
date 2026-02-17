/**
 * Verify Cloudflare Turnstile CAPTCHA token
 * @param {string} token - The CAPTCHA token from the frontend
 * @returns {Promise<{success: boolean, error?: string}>} - Returns verification result
 */
export const verifyTurnstileToken = async (token) => {
  if (!token || token.trim() === '') {
    return { 
      success: false, 
      error: 'CAPTCHA token is missing. Please complete the CAPTCHA widget before submitting.' 
    };
  }

  try {
    // Check if secret key exists
    if (!process.env.TURNSTILE_SECRET_KEY) {
      return { success: false, error: 'Server configuration error' };
    }
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        secret: process.env.TURNSTILE_SECRET_KEY,
        response: token,
      }),
    });

    const data = await response.json();

    if (data.success) {
      return { success: true };
    } else {
      return {
        success: false,
        error: `Cloudflare error: ${data['error-codes']?.join(', ') || 'Unknown error'}`,
      };
    }
  } catch (error) {
    console.error('❌ Turnstile API error:', error.message);
    return {
      success: false,
      error: `Verification service error: ${error.message}`,
    };
  }
};
