
// import type { User, UserRole } from "@/services/user.service";
// import { Eye, MoreHorizontal, Ban, UserCheck } from "lucide-react";

// interface UserTableProps {
//   users: User[];
//   onView: (user: User) => void;
//   onChangeRole: (id: string, role: UserRole) => void;
//   onBlock: (id: string) => void;
//   onUnblock: (id: string) => void;
// }

// const UserTable = ({
//   users,
//   onView,
//   onChangeRole,
//   onBlock,
//   onUnblock,
// }: UserTableProps) => {
//   return (
//     <div className="overflow-hidden rounded-xl border border-white/10 bg-[#151522]">
//       <div className="overflow-x-auto">
//         <table className="w-full min-w-[850px] text-left">
//           <thead className="border-b border-white/10 bg-white/[0.02]">
//             <tr className="text-sm text-gray-400">
//               <th className="px-5 py-4 font-medium">Name</th>
//               <th className="px-5 py-4 font-medium">Email</th>
//               <th className="px-5 py-4 font-medium">Role</th>
//               <th className="px-5 py-4 font-medium">Status</th>
//               <th className="px-5 py-4 font-medium">Registered</th>
//               <th className="px-5 py-4 text-right font-medium">Actions</th>
//             </tr>
//           </thead>

//           <tbody className="divide-y divide-white/10">
//             {users.map((user) => (
//               <tr key={user._id} className="text-sm text-gray-300">
//                 <td className="px-5 py-4 font-medium text-white">
//                   {user.name}
//                 </td>

//                 <td className="px-5 py-4">{user.email}</td>

//                 <td className="px-5 py-4">
//                   <select
//                     value={user.role}
//                     onChange={(e) =>
//                       onChangeRole(
//                         user._id,
//                         e.target.value as UserRole
//                       )
//                     }
//                     className="rounded-md border border-white/10 bg-[#0B0B12] px-2 py-1.5 text-white outline-none"
//                   >
//                     <option value="buyer">Buyer</option>
//                     <option value="seller">Seller</option>
//                     <option value="admin">Admin</option>
//                   </select>
//                 </td>

//                 <td className="px-5 py-4">
//                   <span
//                     className={`rounded-full px-3 py-1 text-xs font-medium ${
//                       user.status === "active"
//                         ? "bg-green-500/10 text-green-400"
//                         : "bg-red-500/10 text-red-400"
//                     }`}
//                   >
//                     {user.status}
//                   </span>
//                 </td>

//                 <td className="px-5 py-4">
//                   {new Date(user.createdAt).toLocaleDateString()}
//                 </td>

//                 <td className="px-5 py-4">
//                   <div className="flex items-center justify-end gap-2">
//                     <button
//                       onClick={() => onView(user)}
//                       title="View Details"
//                       className="rounded-lg p-2 text-gray-400 hover:bg-purple-500/10 hover:text-purple-400"
//                     >
//                       <Eye size={17} />
//                     </button>

//                     {user.status === "active" ? (
//                       <button
//                         onClick={() => onBlock(user._id)}
//                         title="Block User"
//                         className="rounded-lg p-2 text-gray-400 hover:bg-red-500/10 hover:text-red-400"
//                       >
//                         <Ban size={17} />
//                       </button>
//                     ) : (
//                       <button
//                         onClick={() => onUnblock(user._id)}
//                         title="Unblock User"
//                         className="rounded-lg p-2 text-gray-400 hover:bg-green-500/10 hover:text-green-400"
//                       >
//                         <UserCheck size={17} />
//                       </button>
//                     )}
//                   </div>
//                 </td>
//               </tr>
//             ))}

//             {users.length === 0 && (
//               <tr>
//                 <td
//                   colSpan={6}
//                   className="px-5 py-12 text-center text-gray-400"
//                 >
//                   No users found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default UserTable;


import type { User, UserRole } from "@/services/user.service";
import { Eye, Ban, UserCheck } from "lucide-react";

interface UserTableProps {
  users: User[];
  onView: (user: User) => void;
  onChangeRole: (id: string, role: UserRole) => void;
  onBlock: (id: string) => void;
  onUnblock: (id: string) => void;
}

const UserTable = ({
  users,
  onView,
  onChangeRole,
  onBlock,
  onUnblock,
}: UserTableProps) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#151522]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead className="border-b border-white/[0.08] bg-white/[0.02]">
            <tr className="text-sm text-[#A1A1AA]">
              <th className="px-5 py-4 font-medium">Name</th>
              <th className="px-5 py-4 font-medium">Email</th>
              <th className="px-5 py-4 font-medium">Role</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Registered</th>
              <th className="px-5 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/[0.08]">
            {users.map((user) => (
              <tr
                key={user._id}
                className="text-sm text-[#D4D4DC] transition hover:bg-white/[0.02]"
              >
                <td className="px-5 py-4 font-medium text-white">
                  {user.name}
                </td>

                <td className="px-5 py-4">{user.email}</td>

                <td className="px-5 py-4">
                  <select
                    value={user.role}
                    onChange={(e) =>
                      onChangeRole(user._id, e.target.value as UserRole)
                    }
                    className="rounded-lg border border-white/[0.08] bg-[#0B0B12] px-3 py-2 text-xs text-white outline-none transition focus:border-[#8B5CF6]"
                  >
                    <option value="buyer">Buyer</option>
                    <option value="seller">Seller</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                      user.status === "active"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>

                <td className="px-5 py-4 text-[#A1A1AA]">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onView(user)}
                      title="View Details"
                      className="rounded-lg bg-[#2D1B69] p-2 text-[#C4B5FD] transition hover:bg-[#8B5CF6] hover:text-white"
                    >
                      <Eye size={17} />
                    </button>

                    {user.status === "active" ? (
                      <button
                        onClick={() => onBlock(user._id)}
                        title="Block User"
                        className="rounded-lg bg-red-500/10 p-2 text-red-400 transition hover:bg-red-500 hover:text-white"
                      >
                        <Ban size={17} />
                      </button>
                    ) : (
                      <button
                        onClick={() => onUnblock(user._id)}
                        title="Unblock User"
                        className="rounded-lg bg-green-500/10 p-2 text-green-400 transition hover:bg-green-500 hover:text-white"
                      >
                        <UserCheck size={17} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-12 text-center text-sm text-[#71717A]"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTable;

