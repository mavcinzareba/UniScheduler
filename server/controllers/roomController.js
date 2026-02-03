const Room = require('../models/Room');




exports.getRooms = async (req, res) => {
    try {
        const rooms = await Room.find();
        res.status(200).json(rooms);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};




exports.createRoom = async (req, res) => {
    try {
        const { name, capacity, equipment } = req.body;
        const room = await Room.create({
            name,
            capacity,
            equipment,
        });
        res.status(201).json(room);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};




exports.updateRoom = async (req, res) => {
    try {
        const room = await Room.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(room);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};