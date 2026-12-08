import User from "../models/User.js";

export async function verifyAdmin(req, res, next) {
    try {
        const user = await User.findById(req.user.userId);

        if (!user || user.role !== 'admin') {
            return res.status(403).json({ success: false, message: 'Access denied: Admins only' });
        }

        next();
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
}