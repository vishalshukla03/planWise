import validator from "validator";

interface SignupData {
  firstName: string;
  lastName: string;
  emailId: string;
  password: string;
}

export const validateSignUpData = (
  data: SignupData
): true => {
  const {
    firstName,
    lastName,
    emailId,
    password,
  } = data;

  if (!firstName || !lastName) {
    throw new Error(
      "First name and last name are required"
    );
  }

  if (
    firstName.trim().length < 3 ||
    firstName.trim().length > 30
  ) {
    throw new Error(
      "First name should be between 3 and 30 characters"
    );
  }

  if (
    lastName.trim().length < 3 ||
    lastName.trim().length > 30
  ) {
    throw new Error(
      "Last name should be between 3 and 30 characters"
    );
  }

  if (!emailId || !validator.isEmail(emailId)) {
    throw new Error("Please enter Valid emailId");
  }

  if (
    !password ||
    !validator.isStrongPassword(password)
  ) {
    throw new Error(
      "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one symbol"
    );
  }

  return true;
};