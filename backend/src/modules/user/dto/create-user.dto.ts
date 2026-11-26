export type CreateUser = {
  email: string;
  passwordHash: string;
  firstName: string | undefined;
  lastName: string | undefined;
};
