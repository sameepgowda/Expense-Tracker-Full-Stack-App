import { User } from "./User.js";
import { Profile } from "./Profile.js";

User.hasMany(Profile);
Profile.belongsTo(User);

export {User, Profile};