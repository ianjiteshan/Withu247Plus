import logger from '../utils/logger.js';

/**
 * Handle escalation based on risk classification.
 * 
 * @param {Object} riskResult - The result from the risk engine
 * @returns {Object} - Escalation details and recommendations
 */
const handleEscalation = (riskResult) => {
    const { classification, score } = riskResult;

    let escalationRequired = false;
    let recommendation = "Continue monitoring your symptoms and maintain a healthy routine.";
    let actions = [];

    if (classification === 'high') {
        escalationRequired = true;
        recommendation = "URGENT: Your risk level is high. We strongly recommend consulting a medical professional immediately.";
        actions = ["Contact Emergency Services", "Schedule Urgent Doctor Appointment", "Notify Emergency Contact"];
    } else if (classification === 'medium') {
        escalationRequired = false;
        recommendation = "Your risk level is moderate. It's advisable to schedule a check-up with your primary care physician.";
        actions = ["Schedule Doctor Appointment", "Track Symptoms Daily"];
    }

    const result = {
        escalationRequired,
        recommendation,
        actions,
        timestamp: new Date().toISOString()
    };

    if (escalationRequired) {
        logger.warn('High risk escalation triggered', { score, recommendation });
    }

    return result;
};

export { handleEscalation };
