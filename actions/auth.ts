"use server";

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder-lms.supabase.co";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-lms-anon-key";

const supabase = createClient(supabaseUrl, supabaseKey);



// ============================
// REGISTER STUDENT
// ============================

export async function registerStudent(
  formData: FormData
) {
  try {
    const full_name = formData.get(
      "full_name"
    ) as string;

    const age = Number(
      formData.get("age")
    );

    const class_name = formData.get(
      "class_name"
    ) as string;

    const country = formData.get(
      "country"
    ) as string;

    const address = formData.get(
      "address"
    ) as string;

    const phone = formData.get(
      "phone"
    ) as string;

    const email = formData.get(
      "email"
    ) as string;

    const password = formData.get(
      "password"
    ) as string;



    // CHECK EMAIL EXISTS
    const {
      data: existingEmail,
    } = await supabase
      .from("profiles")
      .select("email")
      .ilike("email", email)
      .maybeSingle();

    if (existingEmail) {
      return {
        error:
          "Email already registered",
      };
    }



    // CHECK PHONE EXISTS
    const {
      data: existingPhone,
    } = await supabase
      .from("profiles")
      .select("phone")
      .eq("phone", phone)
      .maybeSingle();

    if (existingPhone) {
      return {
        error:
          "Phone already registered",
      };
    }



    // CREATE AUTH USER
    const {
      data: authData,
      error: authError,
    } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role: "student",
          full_name,
        },
      },
    });

    if (authError) {
      return {
        error: authError.message,
      };
    }

    const user = authData.user;

    if (!user) {
      return {
        error:
          "Failed to create user",
      };
    }



    // UPSERT PROFILE (handles both direct insert and updating pre-created profiles from auth triggers)
    const {
      error: profileError,
    } = await supabase
      .from("profiles")
      .upsert({
        id: user.id,
        full_name,
        age,
        class_name,
        country,
        address,
        phone,
        email,
        role: "student",
      });

    if (profileError) {
      return {
        error:
          profileError.message,
      };
    }

    return {
      success: true,
      user: {
        email,
        name: full_name,
        role: "student",
      },
    };
  } catch (error) {
    return {
      error:
        "Something went wrong",
    };
  }
}



// ============================
// LOGIN STUDENT
// ============================

export async function loginStudent(
  formData: FormData
) {
  const email = formData.get(
    "email"
  ) as string;

  const password = formData.get(
    "password"
  ) as string;

  const { error } =
    await supabase.auth.signInWithPassword({
      email,
      password,
    });

  if (error) {
    return {
      error:
        "Incorrect email or password",
    };
  }

  // Fetch student profile to get full name
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .ilike("email", email)
    .maybeSingle();

  return {
    success: true,
    user: {
      email,
      name: profile?.full_name || "Student",
      role: profile?.role || "student",
    },
  };
}



// ============================
// CREATE TEACHER
// ============================

export async function createTeacher(
  formData: FormData
) {
  const full_name = formData.get(
    "full_name"
  ) as string;

  const email = formData.get(
    "email"
  ) as string;

  const password = formData.get(
    "password"
  ) as string;

  const {
    data: teacherExists,
  } = await supabase
    .from("teachers")
    .select("*")
    .ilike("email", email)
    .maybeSingle();

  if (teacherExists) {
    return {
      error:
        "Teacher already exists",
    };
  }

  const { error } = await supabase
    .from("teachers")
    .insert({
      full_name,
      email,
      password,
    });

  if (error) {
    return {
      error: error.message,
    };
  }

  return {
    success: true,
  };
}



// ============================
// LOGIN TEACHER
// ============================

export async function loginTeacher(
  formData: FormData
) {
  const email = formData.get(
    "email"
  ) as string;

  const password = formData.get(
    "password"
  ) as string;

  const { data } = await supabase
    .from("teachers")
    .select("*")
    .ilike("email", email)
    .eq("password", password)
    .maybeSingle();

  if (!data) {
    return {
      error:
        "Teacher not found",
    };
  }

  return {
    success: true,
    user: {
      email: data.email,
      name: data.full_name,
      role: "teacher",
    },
  };
}

// ============================
// GET ALL TEACHERS
// ============================

export async function getTeachers() {
  try {
    const { data, error } = await supabase
      .from("teachers")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return { error: error.message };
    }
    return { data };
  } catch (err: any) {
    return { error: err.message || "Failed to fetch teachers" };
  }
}

// ============================
// GET ALL STUDENTS
// ============================

export async function getStudents() {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("role", "student")
      .order("full_name", { ascending: true });

    if (error) {
      return { error: error.message };
    }
    return { data };
  } catch (err: any) {
    return { error: err.message || "Failed to fetch students" };
  }
}