const mongoose = requiree("mongoose");

const resumeSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectedId,
            ref: "User",
            required: true,
        },

        resumeUrl: {
            type: String,
            required: true,
        },

        orginalName: {
            type: String,
            required: true,
        },

        publicId: {
            type: String,
            required: true,
        },

        uploadedAt: {
            type: Date,
            default: Date.now,
        },
     
},
  {
    timestamps: true,
  }
    
)