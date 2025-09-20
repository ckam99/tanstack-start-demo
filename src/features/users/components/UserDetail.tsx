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
        <div>Name: {user?.name}</div>
        <div>Username: {user?.username}</div>
        <div>Email: {user?.email}</div>
        <div>Phone: {user?.phone}</div>

        <div className="mb-4" />
        <hr />

        <div className="mt-4" />
        <div>
          Address: {user?.address.city}, {user?.address.street},{" "}
          {user?.address.suite}, {user?.address.zipcode}
        </div>

        <div>
          Geo: {user?.address.geo.lat}, {user?.address.geo.lng}
        </div>

        <div className="mb-4" />
        <hr />

        <div className="mt-4" />
        <div>
          Company: {user?.company.name}, {user?.company.catchPhrase},{" "}
          {user?.company.bs}
        </div>
      </div>
    </div>
  );
};

