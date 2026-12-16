
// "use client";

// import { useEffect, useMemo, useState } from "react";
// import { toast } from "react-toastify";
// import UserStats from "@/components/users(admin)/userStats";
// import UserFilters from "@/components/users(admin)/userFilters";
// import UserTable from "@/components/users(admin)/userTable";
// import UserDetails from "@/components/users(admin)/userDetails";
// import { blockUser, changeUserRole, getAllUsers, unblockUser, User, UserRole, UserStatus } from "@/services/user.service";

// const AdminUsersPage = () => {
//   const [users, setUsers] = useState<User[]>([]);
//   const [selectedUser, setSelectedUser] = useState<User | null>(null);

//   const [search, setSearch] = useState("");
//   const [role, setRole] = useState<UserRole | "all">("all");
//   const [status, setStatus] = useState<UserStatus | "all">("all");

//   const [loading, setLoading] = useState(true);

//   // Fetch all users
//   const fetchUsers = async () => {
//     try {
//       setLoading(true);

//       const response = await getAllUsers();
//       setUsers(response.data);
//     } catch (error) {
//       toast.error(
//         error instanceof Error ? error.message : "Failed to load users"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // Search and filter users
//   const filteredUsers = useMemo(() => {
//     return users.filter((user) => {
//       const matchesSearch =
//         user.name.toLowerCase().includes(search.toLowerCase()) ||
//         user.email.toLowerCase().includes(search.toLowerCase());

//       const matchesRole = role === "all" || user.role === role;
//       const matchesStatus = status === "all" || user.status === status;

//       return matchesSearch && matchesRole && matchesStatus;
//     });
//   }, [users, search, role, status]);

//   // Update a user in the state
//   const updateUser = (updatedUser: User) => {
//     setUsers((previousUsers) =>
//       previousUsers.map((user) =>
//         user._id === updatedUser._id ? updatedUser : user
//       )
//     );

//     setSelectedUser((previousUser) =>
//       previousUser?._id === updatedUser._id ? updatedUser : previousUser
//     );
//   };

//   // Change user role
//   const handleChangeRole = async (id: string, newRole: UserRole) => {
//     const user = users.find((item) => item._id === id);

//     if (!user || user.role === newRole) return;

//     const confirmed = window.confirm(
//       `Change ${user.name}'s role to ${newRole}?`
//     );

//     if (!confirmed) return;

//     try {
//       const response = await changeUserRole(id, newRole);

//       updateUser(response.data);
//       toast.success("User role updated successfully");
//     } catch (error) {
//       toast.error(
//         error instanceof Error ? error.message : "Failed to change role"
//       );
//       fetchUsers();
//     }
//   };

//   // Block user
//   const handleBlockUser = async (id: string) => {
//     const confirmed = window.confirm("Are you sure you want to block this user?");

//     if (!confirmed) return;

//     try {
//       const response = await blockUser(id);

//       updateUser(response.data);
//       toast.success("User blocked successfully");
//     } catch (error) {
//       toast.error(
//         error instanceof Error ? error.message : "Failed to block user"
//       );
//       fetchUsers();
//     }
//   };

//   // Unblock user
//   const handleUnblockUser = async (id: string) => {
//     try {
//       const response = await unblockUser(id);

//       updateUser(response.data);
//       toast.success("User unblocked successfully");
//     } catch (error) {
//       toast.error(
//         error instanceof Error ? error.message : "Failed to unblock user"
//       );
//     }
//   };

//   return (
//     <div className="min-h-screen space-y-8 bg-[#0B0B12] p-4 text-white sm:p-6 lg:p-8">
//       {/* Page Heading */}
//       <div>
//         <h1 className="text-2xl font-semibold text-white">
//           User Management
//         </h1>
//         <p className="mt-1 text-sm text-gray-400">
//           Manage registered buyers, sellers, and administrators.
//         </p>
//       </div>

//       {/* User Statistics */}
//       <UserStats users={users} />

//       {/* Search and Filters */}
//       <UserFilters
//         search={search}
//         setSearch={setSearch}
//         role={role}
//         setRole={setRole}
//         status={status}
//         setStatus={setStatus}
//       />

//       {/* User Table */}
//       {loading ? (
//         <div className="rounded-xl border border-white/10 bg-[#151522] py-12 text-center text-gray-400">
//           Loading users...
//         </div>
//       ) : (
//         <UserTable
//           users={filteredUsers}
//           onView={setSelectedUser}
//           onChangeRole={handleChangeRole}
//           onBlock={handleBlockUser}
//           onUnblock={handleUnblockUser}
//         />
//       )}

//       {/* User Details Modal */}
//       <UserDetails
//         user={selectedUser}
//         onClose={() => setSelectedUser(null)}
//       />
//     </div>
//   );
// };

// export default AdminUsersPage;

"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

import UserStats from "@/components/users(admin)/userStats";
import UserFilters from "@/components/users(admin)/userFilters";
import UserTable from "@/components/users(admin)/userTable";
import UserDetails from "@/components/users(admin)/userDetails";


import {
  blockUser,
  changeUserRole,
  getAllUsers,
  unblockUser,
} from "@/services/user.service";

import type {
  User,
  UserRole,
  UserStatus,
} from "@/services/user.service";
import ConfirmDialog from "@/components/users(admin)/confirmDialog";

type PendingAction =
  | { type: "role"; user: User; role: UserRole }
  | { type: "block"; user: User }
  | { type: "unblock"; user: User };

const AdminUsersPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const [search, setSearch] = useState("");
  const [role, setRole] = useState<UserRole | "all">("all");
  const [status, setStatus] = useState<UserStatus | "all">("all");

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);

  // Fetch all users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await getAllUsers();
      setUsers(response.data);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load users"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Search and filter users
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole = role === "all" || user.role === role;
      const matchesStatus = status === "all" || user.status === status;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, role, status]);

  // Update a user in the state
  const updateUser = (updatedUser: User) => {
    setUsers((previousUsers) =>
      previousUsers.map((user) =>
        user._id === updatedUser._id ? updatedUser : user
      )
    );

    setSelectedUser((previousUser) =>
      previousUser?._id === updatedUser._id ? updatedUser : previousUser
    );
  };

  // Open role confirmation
  const handleChangeRole = (id: string, newRole: UserRole) => {
    const user = users.find((item) => item._id === id);

    if (!user || user.role === newRole) return;

    setPendingAction({ type: "role", user, role: newRole });
  };

  // Open block confirmation
  const handleBlockUser = (id: string) => {
    const user = users.find((item) => item._id === id);

    if (!user) return;

    setPendingAction({ type: "block", user });
  };

  // Open unblock confirmation
  const handleUnblockUser = (id: string) => {
    const user = users.find((item) => item._id === id);

    if (!user) return;

    setPendingAction({ type: "unblock", user });
  };

  // Confirm and execute action
  const handleConfirmAction = async () => {
    if (!pendingAction || actionLoading) return;

    try {
      setActionLoading(true);

      let response;

      if (pendingAction.type === "role") {
        response = await changeUserRole(
          pendingAction.user._id,
          pendingAction.role
        );
        toast.success("User role updated successfully");
      } else if (pendingAction.type === "block") {
        response = await blockUser(pendingAction.user._id);
        toast.success("User blocked successfully");
      } else {
        response = await unblockUser(pendingAction.user._id);
        toast.success("User unblocked successfully");
      }

      updateUser(response.data);
      setPendingAction(null);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Action failed"
      );
      fetchUsers();
      setPendingAction(null);
    } finally {
      setActionLoading(false);
    }
  };

  // Confirmation dialog content
  const dialogContent = (() => {
    if (!pendingAction) return null;

    if (pendingAction.type === "role") {
      return {
        title: "Change User Role?",
        message: `Are you sure you want to change ${pendingAction.user.name}'s role to ${pendingAction.role}?`,
        confirmText: "Change Role",
        variant: "primary" as const,
      };
    }

    if (pendingAction.type === "block") {
      return {
        title: "Block User?",
        message: `Are you sure you want to block ${pendingAction.user.name}?`,
        confirmText: "Block User",
        variant: "danger" as const,
      };
    }

    return {
      title: "Unblock User?",
      message: `Are you sure you want to unblock ${pendingAction.user.name}?`,
      confirmText: "Unblock User",
      variant: "primary" as const,
    };
  })();

  return (
    <div className="min-h-screen space-y-8 bg-[#0B0B12] p-4 text-white sm:p-6 lg:p-8">
      {/* Page Heading */}
      <div>
        <p className="mb-2 text-sm font-medium text-[#A78BFA]">
          ADMIN PANEL
        </p>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          User Management
        </h1>

        <p className="mt-2 text-sm text-[#A1A1AA]">
          Manage registered buyers, sellers, and administrators.
        </p>
      </div>

      {/* User Statistics */}
      <UserStats users={users} />

      {/* Search and Filters */}
      <UserFilters
        search={search}
        setSearch={setSearch}
        role={role}
        setRole={setRole}
        status={status}
        setStatus={setStatus}
      />

      {/* User Table */}
      {loading ? (
        <div className="rounded-2xl border border-white/[0.08] bg-[#151522] py-12 text-center text-[#A1A1AA]">
          Loading users...
        </div>
      ) : (
        <UserTable
          users={filteredUsers}
          onView={setSelectedUser}
          onChangeRole={handleChangeRole}
          onBlock={handleBlockUser}
          onUnblock={handleUnblockUser}
        />
      )}

      {/* User Details Modal */}
      <UserDetails
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />

      {/* Confirmation Dialog */}
      {dialogContent && (
        <ConfirmDialog
          open={!!pendingAction}
          title={dialogContent.title}
          message={dialogContent.message}
          confirmText={dialogContent.confirmText}
          variant={dialogContent.variant}
          loading={actionLoading}
          onConfirm={handleConfirmAction}
          onCancel={() => setPendingAction(null)}
        />
      )}
    </div>
  );
};

export default AdminUsersPage;
