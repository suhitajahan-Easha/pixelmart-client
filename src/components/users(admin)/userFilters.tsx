
// import type { UserRole, UserStatus } from "@/services/user.service";
// import { Search } from "lucide-react";

// interface UserFiltersProps {
//   search: string;
//   setSearch: (value: string) => void;
//   role: UserRole | "all";
//   setRole: (value: UserRole | "all") => void;
//   status: UserStatus | "all";
//   setStatus: (value: UserStatus | "all") => void;
// }

// const UserFilters = ({
//   search,
//   setSearch,
//   role,
//   setRole,
//   status,
//   setStatus,
// }: UserFiltersProps) => {
//   return (
//     <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#151522] p-4 lg:flex-row lg:items-center">
//       {/* Search */}
//       <div className="flex flex-1 items-center gap-2 rounded-lg border border-white/10 bg-[#0B0B12] px-3">
//         <Search size={18} className="text-gray-400" />

//         <input
//           type="text"
//           placeholder="Search by name or email..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-500"
//         />
//       </div>

//       {/* Role Filter */}
//       <select
//         value={role}
//         onChange={(e) =>
//           setRole(e.target.value as UserRole | "all")
//         }
//         className="rounded-lg border border-white/10 bg-[#0B0B12] px-3 py-3 text-sm text-white outline-none"
//       >
//         <option value="all">All Roles</option>
//         <option value="buyer">Buyers</option>
//         <option value="seller">Sellers</option>
//         <option value="admin">Admins</option>
//       </select>

//       {/* Status Filter */}
//       <select
//         value={status}
//         onChange={(e) =>
//           setStatus(e.target.value as UserStatus | "all")
//         }
//         className="rounded-lg border border-white/10 bg-[#0B0B12] px-3 py-3 text-sm text-white outline-none"
//       >
//         <option value="all">All Status</option>
//         <option value="active">Active</option>
//         <option value="blocked">Blocked</option>
//       </select>
//     </div>
//   );
// };

// export default UserFilters;


import type { UserRole, UserStatus } from "@/services/user.service";
import { Search } from "lucide-react";

interface UserFiltersProps {
  search: string;
  setSearch: (value: string) => void;
  role: UserRole | "all";
  setRole: (value: UserRole | "all") => void;
  status: UserStatus | "all";
  setStatus: (value: UserStatus | "all") => void;
}

const UserFilters = ({
  search,
  setSearch,
  role,
  setRole,
  status,
  setStatus,
}: UserFiltersProps) => {
  const inputStyle =
    "rounded-lg border border-white/[0.08] bg-[#0B0B12] px-3 py-3 text-sm text-white outline-none transition focus:border-[#8B5CF6]";

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/[0.08] bg-[#151522] p-4 lg:flex-row lg:items-center">
      {/* Search */}
      <div className="flex flex-1 items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0B0B12] px-3 transition focus-within:border-[#8B5CF6]">
        <Search size={18} className="shrink-0 text-[#A1A1AA]" />

        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-[#71717A]"
        />
      </div>

      {/* Role Filter */}
      <select
        value={role}
        onChange={(e) => setRole(e.target.value as UserRole | "all")}
        className={inputStyle}
      >
        <option value="all">All Roles</option>
        <option value="buyer">Buyers</option>
        <option value="seller">Sellers</option>
        <option value="admin">Admins</option>
      </select>

      {/* Status Filter */}
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as UserStatus | "all")}
        className={inputStyle}
      >
        <option value="all">All Status</option>
        <option value="active">Active</option>
        <option value="blocked">Blocked</option>
      </select>
    </div>
  );
};

export default UserFilters;

