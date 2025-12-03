import { User } from "@type/user";

export const userHasRoles = (user: User, roleIds: number[]): boolean =>
  !!user.roles?.some((role) => roleIds.includes(role.id));

