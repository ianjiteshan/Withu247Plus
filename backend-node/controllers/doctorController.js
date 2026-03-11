import DoctorQuery from '../models/DoctorQuery.js';
import logger from '../utils/logger.js';

export const getNearbyDoctors = async (req, res) => {
    const { latitude, longitude, specialty } = req.query;
    const userId = req.userId;

    try {
        if (!latitude || !longitude) {
            return res.status(400).json({
                success: false,
                error: 'Latitude and longitude are required',
            });
        }

        logger.info(
            `Finding nearby doctors for user ${userId} at (${latitude}, ${longitude}), specialty: ${specialty || 'any'}`
        );

        // TODO: Replace with real Google Maps / Places API call in Phase 7
        const mockDoctors = [
            {
                name: 'Dr. Priya Sharma',
                specialty: specialty || 'General Practitioner',
                rating: 4.5,
                distance_km: 1.2,
                phone: '+91-9876543210',
                address: '123 Health Street, Medical Complex',
                place_id: 'mock-place-id-1',
            },
            {
                name: 'Dr. Rajesh Kumar',
                specialty: specialty || 'General Practitioner',
                rating: 4.3,
                distance_km: 2.5,
                phone: '+91-9876543211',
                address: '456 Care Avenue, City Hospital',
                place_id: 'mock-place-id-2',
            },
        ];

        const mockHospitals = [
            {
                name: 'City General Hospital',
                rating: 4.2,
                distance_km: 0.8,
                phone: '+91-1234567890',
                address: '789 Emergency Road',
                place_id: 'mock-hospital-id-1',
            },
        ];

        // Save query to database
        try {
            const query = new DoctorQuery({
                userId,
                specialty: specialty || 'General',
                location: {
                    latitude: parseFloat(latitude),
                    longitude: parseFloat(longitude),
                },
                nearby_doctors: mockDoctors,
                nearby_hospitals: mockHospitals,
            });
            await query.save();
            logger.info(`Doctor query saved for user ${userId}`);
        } catch (dbError) {
            logger.error(`Failed to save doctor query: ${dbError.message}`);
        }

        return res.status(200).json({
            success: true,
            data: {
                nearby_doctors: mockDoctors,
                nearby_hospitals: mockHospitals,
            },
        });
    } catch (error) {
        logger.error('Nearby doctors error:', error.message);
        return res.status(500).json({
            success: false,
            error: 'Failed to find nearby doctors',
            details: error.message,
        });
    }
};
