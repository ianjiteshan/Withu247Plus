import SymptomRecord from '../models/SymptomRecord.js';
import logger from '../utils/logger.js';

export const analyzeSymptoms = async (req, res) => {
    const { symptoms } = req.body;
    const userId = req.userId;

    try {
        if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'Symptoms array is required',
            });
        }

        logger.info(`Analyzing symptoms for user ${userId}: ${symptoms.join(', ')}`);

        // TODO: Replace with real AI service call in Phase 3
        const analysisResult = {
            possible_conditions: [
                {
                    condition: 'Common Cold',
                    likelihood: 0.7,
                    description: 'Viral infection of the upper respiratory tract',
                },
                {
                    condition: 'Seasonal Allergies',
                    likelihood: 0.2,
                    description: 'Immune response to environmental allergens',
                },
            ],
            severity_score: 0.3,
            recommended_specialist: 'General Practitioner',
            treatment_summary:
                'Rest, stay hydrated, and use OTC medications for symptom relief. Consult a doctor if symptoms persist beyond 7 days.',
            medical_sources: [],
        };

        // Save symptom record to database
        try {
            const record = new SymptomRecord({
                userId,
                symptoms,
                ...analysisResult,
            });
            await record.save();
            logger.info(`Symptom record saved for user ${userId}`);
        } catch (dbError) {
            logger.error(`Failed to save symptom record: ${dbError.message}`);
        }

        return res.status(200).json({
            success: true,
            data: analysisResult,
        });
    } catch (error) {
        logger.error('Symptom analysis error:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Symptom analysis failed',
            details: error.message,
        });
    }
};

export const triageSymptoms = async (req, res) => {
    const { symptoms } = req.body;
    const userId = req.userId;

    try {
        if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'Symptoms array is required',
            });
        }

        logger.info(`Triaging symptoms for user ${userId}: ${symptoms.join(', ')}`);

        // TODO: Replace with real MediSync triage logic in Phase 4
        const triageResult = {
            recommended_specialty: 'General Practice',
            urgency_level: 'routine',
            next_steps: [
                'Schedule an appointment with your GP',
                'Monitor symptoms for changes',
                'Seek emergency care if symptoms worsen significantly',
            ],
        };

        return res.status(200).json({
            success: true,
            data: triageResult,
        });
    } catch (error) {
        logger.error('Triage error:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Triage failed',
            details: error.message,
        });
    }
};

export const getSymptomHistory = async (req, res) => {
    const userId = req.userId;
    const { limit = 50, skip = 0 } = req.query;

    try {
        const records = await SymptomRecord.find({ userId })
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .skip(parseInt(skip));

        return res.status(200).json({
            success: true,
            data: records,
        });
    } catch (error) {
        logger.error('Get symptom history error:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Failed to retrieve symptom history',
            details: error.message,
        });
    }
};
