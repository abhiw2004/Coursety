require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const { User } = require("../db");

async function main() {
  const email = process.argv[2];
  const password = process.argv[3];

  if (!email) {
    console.error("Usage: node scripts/makeAdmin.js <email> [password]");
    console.error("Examples:");
    console.error("  node scripts/makeAdmin.js admin@test.com          # Promote existing user");
    console.error("  node scripts/makeAdmin.js admin@test.com Admin123 # Create new admin");
    process.exit(1);
  }

  if (!process.env.MONGODB_URL) {
    console.error("MONGODB_URL is not set");
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URL);

  try {
    // Try to find existing user
    let user = await User.findOne({ email: email.toLowerCase() });

    if (user) {
      // User exists, just promote to admin
      user.role = "admin";
      await user.save();
      console.log(`✅ User ${user.email} is now an admin.`);
    } else if (password) {
      // User doesn't exist and password provided, create new admin
      const passwordHash = await bcrypt.hash(password, 10);
      user = await User.create({
        email: email.toLowerCase(),
        passwordHash,
        firstName: "Admin",
        lastName: "User",
        role: "admin",
      });
      console.log(`✅ Created new admin user: ${user.email}`);
      console.log(`   Password: ${password}`);
      console.log(`   You can now sign in with these credentials.`);
    } else {
      // User doesn't exist and no password provided
      console.error(`❌ No user found with email: ${email}`);
      console.error(`\nOptions:`);
      console.error(`  1. Sign up first at http://localhost:5173/signup`);
      console.error(`  2. Or provide a password to create new admin:`);
      console.error(`     node scripts/makeAdmin.js ${email} YourPassword123`);
      process.exit(2);
    }
  } finally {
    await mongoose.connection.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
