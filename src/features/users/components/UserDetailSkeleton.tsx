export const UserDetailSkeleton = ({ className }: { className?: string}) => {
  return (
    <div className={className}>
      <h2 className="text-2xl font-bold mt-6">User Detail</h2>
      <hr />
      <div className="mt-4">
        <div className="bg-gray-200 h-6 w-1/3 rounded mb-2" /> {/* Name */}
        <div className="bg-gray-200 h-6 w-1/4 rounded mb-2" /> {/* Username */}
        <div className="bg-gray-200 h-6 w-1/2 rounded mb-2" /> {/* Email */}
        <div className="bg-gray-200 h-6 w-1/3 rounded mb-4" /> {/* Phone */}
        <div className="mb-4" />
        <hr />
        <div className="mt-4" />
        <div className="bg-gray-200 h-6 w-2/3 rounded mb-2" /> {/* Address */}
        <div className="bg-gray-200 h-6 w-1/2 rounded mb-2" /> {/* Geo */}
        <div className="mb-4" />
        <hr />
        <div className="mt-4" />
        <div className="bg-gray-200 h-6 w-2/3 rounded mb-2" /> {/* Company */}
      </div>
    </div>
  );
};
