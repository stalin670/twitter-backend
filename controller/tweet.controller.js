import Tweet from '../models/tweet.model.js';
import User from '../models/user.model.js';

export const createTweet = async (req, res) => {
    try {
        const { content } = req.body;
        const userId = req.user;
        const newTweet = new Tweet({
            userId,
            content
        });
        await newTweet.save();
        return res.status(201).json(newTweet);
    }
    catch (error) {
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

export const deleteTweet = async (req, res) => {
    try {
        const tweetId = req.params.id;
        const userId = req.user;
        const tweet = await Tweet.findById(tweetId);
        if (!tweet) {
            return res.status(404).json({ message: "Tweet not found" });
        }
        if (tweet.userId.toString() !== userId) {
            return res.status(403).json({ message: "Unauthorized action" });
        }
        await Tweet.findByIdAndDelete(tweetId);
        return res.status(200).json({ message: "Tweet deleted successfully" });
    }
    catch (error) {
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

export const likeOrDislikeTweet = async (req, res) => {
    try {
        const tweetId = req.params.id;
        const userId = req.user;

        const tweet = await Tweet.findById(tweetId);
        if (!tweet) {
            return res.status(404).json({ message: "Tweet not found" });
        }

        if (tweet.likes.includes(userId)) {
            tweet.likes = tweet.likes.filter(id => id.toString() !== userId);
            await tweet.save();
            return res.status(200).json({ message: "Tweet disliked" });
        }
        else {
            tweet.likes.push(userId);
            await tweet.save();
            return res.status(200).json({ message: "Tweet liked" });
        }
    } catch (error) {
        console.error("likeOrDislikeTweet error:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};


export const getAllTweets = async (req, res) => {
    try {
        const tweets = await Tweet.find().sort({ createdAt: -1 });
        return res.status(200).json(tweets);
    }
    catch (error) {
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

export const getUserTweets = async (req, res) => {
    try {
        const userId = req.params.id;
        const tweets = await Tweet.find({ userId }).sort({ createdAt: -1 });
        return res.status(200).json(tweets);
    }
    catch (error) {
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

export const getExploreTweets = async (req, res) => {
    try {
        const tweets = await Tweet.aggregate([
            {
                $addFields: {
                    likesCount: { $size: "$likes" }
                }
            },
            {
                $sort: { likesCount: -1, createdAt: -1 }
            },
            {
                $limit: 10
            }
        ]);

        return res.status(200).json(tweets);
    } catch (error) {
        console.error("getExploreTweets error:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};
;