import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: [true, "Please provide a username."] },
    email: {
      type: String,
      required: [true, "Please provide an email."],
      unique: true,
      validate: [validator.isEmail, "Email should be in a correct format."],
    },
    password: {
      type: String,
      required: [true, "Please provide a password."],
      minlength: [6, "Password must be at least 6 characters long."],
      select: false,
    },
    confirmPassword: {
      type: String,
      required: [true, "Please provide the password"],
      validate: {
        validator: function (value) {
          return this.password === value;
        },
      },
    },
    passwordCreatedAt: Date,
  },
  { timestamps: true },
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
  this.confirmPassword = undefined;
  if (this.isNew) return;
  if (!this.isNew) this.passwordCreatedAt = Date.now() - 1000;
});

userSchema.methods.correctPassword = async function (candidatePassword) {
  const match = await bcrypt.compare(candidatePassword, this.password);
  return match;
};

userSchema.methods.passwordCreatedAfter = function (jwtTime) {
  if (!this.passwordCreatedAt) return false;
  const changedTimestamp = Math.floor(this.passwordCreatedAt.getTime() / 1000);
  return changedTimestamp > jwtTime;
};

// reset token logic here ->

export default mongoose.model("User", userSchema);
