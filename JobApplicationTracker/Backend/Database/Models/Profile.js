import { sequelize } from "../db.js";


const Profile = sequelize.define("Profile", {


  // Personal information
  fullName: {
    type: DataTypes.STRING(100),
    allowNull: true
  },

  phone: {
    type: DataTypes.STRING(20),
    allowNull: true,
    validate: {
      is: /^[0-9+()\-\s]{7,20}$/
    }
  },

  location: {
    type: DataTypes.STRING(100),
    allowNull: true
  },

  currentJobTitle: {
    type: DataTypes.STRING(100),
    allowNull: true
  },

  yearsOfExperience: {
    type: DataTypes.FLOAT,
    allowNull: true,
    validate: {
      min: 0,
      max: 60
    }
  },

  // A list of skills, for example ["React", "Node.js"]
  skills: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: [],
   
  },

  linkedinUrl: {
    type: DataTypes.STRING(255),
    allowNull: true,
    validate: {
      isUrl: true
    }
  },

  githubUrl: {
    type: DataTypes.STRING(255),
    allowNull: true,
    validate: {
      isUrl: true
    }
  },

  // Career goals
  targetRole: {
    type: DataTypes.STRING(100),
    allowNull: true
  },

  preferredLocations: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: []
  },

  // Any of: full-time, part-time, contract, internship, freelance
  jobTypes: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: []
  },

  // Any of: remote, hybrid, on-site
  workModes: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: []
  }

});

export {Profile};
