import { User } from "../models/user";

type UserDetailProps = {
  user: User
};

export const UserDetail = ({ user }: UserDetailProps) => {
  return (
    <div>
      <h2 className="text-2xl font-bold mt-6">User Detail</h2>
      <hr />
      <div className="mt-4">
        <div>First name: {user?.first_name}</div>
        <div>Last name: {user?.last_name}</div>
        <div>Email: {user?.email}</div>
        <div>Phone: {user?.phone}</div>

        <div className="mb-4" />
        <hr />

        <div className="mt-4" />
        <div>
          permissions: {user?.permissions.join(",")}
        </div>
      </div>
    </div>
  );
};

