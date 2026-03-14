/**
 * GsTravalio Form Submission Service
 *
 * Handles form submissions using static logic
 */

/**
 * Submit form data.
 * @param {string} sheetName - Target sheet tab: 'vendors' | 'contacts' | 'bookings'
 * @param {object} data - Form data object
 * @returns {Promise<{success: boolean, message: string}>}
 */
export async function submitForm(sheetName, data) {
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
        success: true,
        message: 'Your submission has been received! We will get back to you shortly.',
    };
}

export function getEnquiries() {
    return [];
}


