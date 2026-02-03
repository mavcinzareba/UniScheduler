const Reservation = require('../models/Reservation');




exports.createReservation = async (req, res) => {
    try {
        const { room, startTime, endTime, purpose } = req.body;

        const start = new Date(startTime);
        const end = new Date(endTime);

        if (start >= end) {
            return res.status(400).json({ message: 'Start time must be before end time' });
        }

        
        const startHour = start.getHours();
        const endHour = end.getHours();

        
        if (startHour < 8 || endHour > 20 || (endHour === 20 && end.getMinutes() > 0) || start.getDate() !== end.getDate()) {
            return res.status(400).json({ message: 'Reservations are allowed only between 8:00 and 20:00' });
        }

        
        const userConflict = await Reservation.findOne({
            user: req.user.id,
            status: { $in: ['approved', 'pending'] },
            $or: [
                { startTime: { $lt: end }, endTime: { $gt: start } }
            ]
        });

        if (userConflict) {
            return res.status(400).json({ message: 'You already have a reservation during this time slot' });
        }

        
        const conflictingReservation = await Reservation.findOne({
            room,
            status: { $in: ['approved', 'pending'] },
            $or: [
                {
                    startTime: { $lt: end },
                    endTime: { $gt: start }
                }
            ]
        });

        if (conflictingReservation) {
            return res.status(400).json({ message: 'Room is already booked for this time slot' });
        }

        const reservation = await Reservation.create({
            user: req.user.id,
            room,
            startTime,
            endTime,
            purpose,
            status: 'approved' 
        });
        res.status(201).json(reservation);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};




exports.getMyReservations = async (req, res) => {
    try {
        const reservations = await Reservation.find({ user: req.user.id }).populate('room');
        res.status(200).json(reservations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};




exports.getAllReservations = async (req, res) => {
    try {
        const reservations = await Reservation.find().populate('user').populate('room');
        res.status(200).json(reservations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};




exports.getRoomReservations = async (req, res) => {
    try {
        const { roomId } = req.params;
        const { date } = req.query;

        let query = { room: roomId, status: 'approved' };

        
        if (date) {
            const startOfDay = new Date(date);
            startOfDay.setHours(0, 0, 0, 0);

            const endOfDay = new Date(date);
            endOfDay.setHours(23, 59, 59, 999);

            query.startTime = { $gte: startOfDay, $lte: endOfDay };
        }

        const reservations = await Reservation.find(query)
            .select('startTime endTime purpose')
            .sort({ startTime: 1 });

        res.json(reservations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};




exports.updateReservation = async (req, res) => {
    try {
        const { status } = req.body;
        const reservation = await Reservation.findById(req.params.id);

        if (!reservation) {
            return res.status(404).json({ message: 'Reservation not found' });
        }

        reservation.status = status;
        await reservation.save();

        res.status(200).json(reservation);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};




exports.deleteReservation = async (req, res) => {
    try {
        const reservation = await Reservation.findById(req.params.id);

        if (!reservation) {
            return res.status(404).json({ message: 'Reservation not found' });
        }

        
        if (reservation.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ message: 'Not authorized to delete this reservation' });
        }

        await reservation.deleteOne();

        res.status(200).json({ id: req.params.id });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};