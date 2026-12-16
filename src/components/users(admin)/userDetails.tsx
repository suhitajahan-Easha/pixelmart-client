
// import type { User } from "@/services/user.service";
// import { X } from "lucide-react";

// interface UserDetailsProps {
//   user: User | null;
//   onClose: () => void;
// }

// const UserDetails = ({ user, onClose }: UserDetailsProps) => {
//   if (!user) return null;

//   const details = [
//     { label: "Full Name", value: user.name },
//     { label: "Email Address", value: user.email },
//     { label: "User ID", value: user._id },
//     { label: "Role", value: user.role },
//     { label: "Account Status", value: user.status },
//     {
//       label: "Registration Date",
//       value: new Date(user.createdAt).toLocaleDateString(),
//     },
//   ];

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
//       <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#151522] p-6">
//         <div className="mb-6 flex items-center justify-between">
//           <div>
//             <h2 className="text-xl font-semibold text-white">
//               User Details
//             </h2>
//             <p className="mt-1 text-sm text-gray-400">
//               View registered user information.
//             </p>
//           </div>

//           <button
//             onClick={onClose}
//             className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white"
//             aria-label="Close details"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         <div className="space-y-4">
//           {details.map((detail) => (
//             <div
//               key={detail.label}
//               className="flex flex-col gap-1 border-b border-white/10 pb-3 sm:flex-row sm:justify-between"
//             >
//               <span className="text-sm text-gray-400">
//                 {detail.label}
//               </span>

//               <span className="break-all text-sm font-medium capitalize text-white sm:text-right">
//                 {detail.value}
//               </span>
//             </div>
//           ))}
//         </div>

//         <button
//           onClick={onClose}
//           className="mt-6 w-full rounded-lg bg-[#8B5CF6] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#7C3AED]"
//         >
//           Close
//         </button>
//       </div>
//     </div>
//   );
// };

// export default UserDetails;


import type { User } from "@/services/user.service";
import { X, UserRound } from "lucide-react";

interface UserDetailsProps {
  user: User | null;
  onClose: () => void;
}

const UserDetails = ({ user, onClose }: UserDetailsProps) => {
  if (!user) return null;

  const details = [
    { label: "Full Name", value: user.name },
    { label: "Email Address", value: user.email },
    { label: "User ID", value: user._id },
    { label: "Role", value: user.role },
    { label: "Account Status", value: user.status },
    {
      label: "Registration Date",
      value: new Date(user.createdAt).toLocaleDateString(),
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-white/[0.08] bg-[#151522] p-6 shadow-2xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2D1B69]">
              <UserRound size={21} className="text-[#C4B5FD]" />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white">
                User Details
              </h2>
              <p className="mt-1 text-xs text-[#71717A]">
                Registered account information
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close details"
            className="rounded-lg p-2 text-[#A1A1AA] transition hover:bg-white/10 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* User Information */}
        <div className="space-y-4 rounded-xl border border-white/[0.08] bg-[#0B0B12] p-4">
          {details.map((detail) => (
            <div
              key={detail.label}
              className="flex flex-col gap-1 border-b border-white/[0.08] pb-3 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="text-sm text-[#A1A1AA]">
                {detail.label}
              </span>

              <span className="break-all text-sm font-medium capitalize text-white sm:text-right">
                {detail.value}
              </span>
            </div>
          ))}
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="mt-6 w-full rounded-xl bg-[#8B5CF6] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default UserDetails;

