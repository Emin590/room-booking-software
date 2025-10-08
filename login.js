"use server";
import { prisma } from "@/lib/prisma";
import { hash, compare } from "bcryptjs";
import { redirect } from "next/navigation";
// import { PrismaClient } from '@prisma/client' already importing it from "@/lib/prisma";
import { cookies } from "next/headers";

export async function handleLogin(formData) {
  const username = formData.get("username");
  const mail = formData.get("mail");
  const password = formData.get("password");

  // 1. Find user in database
  const user = await prisma.user.findUnique({
    where: { username }
  });

  // 2. Verify password
  if (!user || !(await compare(password, user.password))) {
    return { success: false, error: "Invalid credentials" };
  }

  // 3. Create session - PUT IT HERE!

  const cookieStore = await cookies();
  const sessionData = {
    userId: user.id,
    username: user.username,
    loggedIn: true
  };

  cookieStore.set('session', JSON.stringify(sessionData), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });

  // 4. Log and return success
  console.log("User logged in:", user.username);
  return { success: true, user: { id: user.id, username: user.username } };
}

/*
model User {
  id        String   @id @default(cuid())
  username  String   @unique
  email     String   @unique
  password  String
  name      String?
  avatar    String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Relations - A user can OWN rooms and BOOK rooms
  ownedListings Listing[]  @relation("ListingOwner")  // Rooms this user OWNS
  bookings      Booking[]                             // Rooms this user has BOOKED
  reviews       Review[]                              // Reviews this user has written

  @@map("users")
}
*/

export async function handleSignup(formData) {
  const username = formData.get("username");
  const password = formData.get("password");
  const mail = formData.get("mail");
  // 1. Hash password
  const hashedPassword = await hash(password, 12);

  // 2. Create user in database
  try {
    const user = await prisma.user.create({
      data: {
        username,
        password: hashedPassword,
        email: mail,
      },
    });

    console.log("User created:", user.username);
    
    // 3. CREATE SESSION AFTER SIGNUP (ADD THIS PART)
    const cookieStore = await cookies();
    const sessionData = {
      userId: user.id,
      username: user.username,
      loggedIn: true
  
    };

    cookieStore.set('session', JSON.stringify(sessionData), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });

    return { success: true, user: { id: user.id, username: user.username } };
    
  } catch (error) {
    return { success: false, error: "User already exists" };
  }
}

export async function handleLogout() {
  const cookieStore = await cookies();
  
  // Destroy the session cookie
  cookieStore.delete('session');
  
  console.log("User logged out");
  redirect("/"); // Redirect to homepage after logout
}

export async function getSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get('session');
  
  if (!session) return null;
  
  try {
    return JSON.parse(session.value);
  } catch {
    return null;
  }
}

export async function isAuthenticated() {
  const session = await getSession();
  return !!(session && session.loggedIn);
}