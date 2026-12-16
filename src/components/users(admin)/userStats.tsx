
// import type { User } from "@/services/user.service";
// import { Users, UserCheck, UserX, ShoppingBag, Store, ShieldCheck } from "lucide-react";

// interface UserStatsProps {
//   users: User[];
// }

// const UserStats = ({ users }: UserStatsProps) => {
//   const stats = [
//     {
//       title: "Total Users",
//       value: users.length,
//       icon: Users,
//     },
//     {
//       title: "Buyers",
//       value: users.filter((user) => user.role === "buyer").length,
//       icon: ShoppingBag,
//     },
//     {
//       title: "Sellers",
//       value: users.filter((user) => user.role === "seller").length,
//       icon: Store,
//     },
//     {
//       title: "Admins",
//       value: users.filter((user) => user.role === "admin").length,
//       icon: ShieldCheck,
//     },
//     {
//       title: "Active Users",
//       value: users.filter((user) => user.status === "active").length,
//       icon: UserCheck,
//     },
//     {
//       title: "Blocked Users",
//       value: users.filter((user) => user.status === "blocked").length,
//       icon: UserX,
//     },
//   ];

//   return (
//     <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
//       {stats.map((stat) => {
//         const Icon = stat.icon;

//         return (
//           <div
//             key={stat.title}
//             className="rounded-xl border border-white/10 bg-[#151522] p-5"
//           >
//             <div className="flex items-center justify-between">
//               <p className="text-sm text-gray-400">{stat.title}</p>
//               <Icon size={20} className="text-[#A78BFA]" />
//             </div>

//             <h3 className="mt-3 text-2xl font-semibold text-white">
//               {stat.value}
//             </h3>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default UserStats;

import type { User } from "@/services/user.service";
import {
  Users,
  UserCheck,
  UserX,
  ShoppingBag,
  Store,
  ShieldCheck,
} from "lucide-react";

interface UserStatsProps {
  users: User[];
}

const UserStats = ({ users }: UserStatsProps) => {
  const stats = [
    {
      title: "Total Users",
      value: users.length,
      icon: Users,
    },
    {
      title: "Buyers",
      value: users.filter((user) => user.role === "buyer").length,
      icon: ShoppingBag,
    },
    {
      title: "Sellers",
      value: users.filter((user) => user.role === "seller").length,
      icon: Store,
    },
    {
      title: "Admins",
      value: users.filter((user) => user.role === "admin").length,
      icon: ShieldCheck,
    },
    {
      title: "Active Users",
      value: users.filter((user) => user.status === "active").length,
      icon: UserCheck,
    },
    {
      title: "Blocked Users",
      value: users.filter((user) => user.status === "blocked").length,
      icon: UserX,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-white/[0.08] bg-[#151522] p-5 transition hover:border-[#8B5CF6]/40"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#A1A1AA]">
                {stat.title}
              </p>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2D1B69]">
                <Icon size={19} className="text-[#C4B5FD]" />
              </div>
            </div>

            <h3 className="mt-5 text-3xl font-bold tracking-tight text-white">
              {stat.value}
            </h3>
          </div>
        );
      })}
    </div>
  );
};

export default UserStats;

