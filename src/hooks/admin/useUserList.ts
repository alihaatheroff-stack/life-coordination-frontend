import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  type UserProfile,
  assignUserRole,
  fetchUsersWithRoles,
} from "@/services/admin/usersApi";

export function useUserList() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [newRole, setNewRole] = useState("");

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchUsersWithRoles();
      setUsers(data);
    } catch (error: unknown) {
      console.error("Error loading users:", error);
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  const assignRole = async () => {
    if (!selectedUser || !newRole) return;

    try {
      await assignUserRole(selectedUser.user_id, newRole);
      toast.success(`Role ${newRole} assigned successfully`);
      setSelectedUser(null);
      setNewRole("");
      await loadUsers();
    } catch (error: unknown) {
      console.error("Error assigning role:", error);
      const message =
        error instanceof Error ? error.message : "Failed to assign role";
      toast.error(message);
    }
  };

  const filteredUsers = useMemo(
    () =>
      users.filter(
        (user) =>
          user.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user.user_id.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [users, searchQuery]
  );

  return {
    users,
    loading,
    searchQuery,
    setSearchQuery,
    selectedUser,
    setSelectedUser,
    newRole,
    setNewRole,
    assignRole,
    filteredUsers,
  };
}
