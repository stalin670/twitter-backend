import User from '../models/user.model.js';

export const getUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await User.findById(userId).select('-password');

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json(user);
    }
    catch (error) {
        return res.status(500).json({ message: "Internal Server error" });
    }
};

export const updateUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const updates = req.body;

        const updatedUser = await User.findByIdAndUpdate(userId, updates, { new: true }).select('-password');

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json(updatedUser);
    }
    catch (error) {
        return res.status(500).json({ message: "Internal Server error" });
    }
};


export const deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const deletedUser = await User.findByIdAndDelete(userId);

        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({ message: "User deleted successfully" });
    }
    catch (error) {
        return res.status(500).json({ message: "Internal Server error" });
    }
};

export const followUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const currentUserId = req.user;
        if (userId === currentUserId) {
            return res.status(400).json({ message: "You cannot follow yourself" });
        }
        const userToFollow = await User.findById(userId);
        const currentUser = await User.findById(currentUserId);
        if (!userToFollow || !currentUser) {
            return res.status(404).json({ message: "User not found" });
        }
        if (userToFollow.followers.includes(currentUserId)) {
            return res.status(400).json({ message: "You are already following this user" });
        }
        userToFollow.followers.push(currentUserId);
        currentUser.following.push(userId);
        await userToFollow.save();
        await currentUser.save();
        return res.status(200).json({ message: "User followed successfully" });
    }
    catch (error) {
        return res.status(500).json({ message: "Internal Server error" });
    }
};

export const unfollowUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const currentUserId = req.user;
        if (userId === currentUserId) {
            return res.status(400).json({ message: "You cannot unfollow yourself" });
        }
        const userToUnfollow = await User.findById(userId);
        const currentUser = await User.findById(currentUserId);
        if (!userToUnfollow || !currentUser) {
            return res.status(404).json({ message: "User not found" });
        }
        if (!userToUnfollow.followers.includes(currentUserId)) {
            return res.status(400).json({ message: "You are not following this user" });
        }
        userToUnfollow.followers = userToUnfollow.followers.filter(id => id.toString() !== currentUserId);
        currentUser.following = currentUser.following.filter(id => id.toString() !== userId);
        await userToUnfollow.save();
        await currentUser.save();
        return res.status(200).json({ message: "User unfollowed successfully" });
    }
    catch (error) {
        return res.status(500).json({ message: "Internal Server error" });
    }
};