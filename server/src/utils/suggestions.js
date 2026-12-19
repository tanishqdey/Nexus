import { User } from "../models/user.models.js"
export const generateUsernameSuggestions = async (username) => {
    const suggestions = [];

    while (suggestions.length < 5) {
        const suffix = Math.floor(10 + Math.random() * 990);
        const suggestedUsername = `${username}${suffix}`;

        const exists = await User.exists({
            userName: suggestedUsername
        });

        if (!exists && !suggestions.includes(suggestedUsername)) {
            suggestions.push(suggestedUsername);
        }
    }

    return suggestions;
};