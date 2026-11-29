export const srpExamples = {
  badExample: `import { useQuery, useMutation } from "@tanstack/react-query";

type User = {
  name: string;
  email: string;
};

function UserProfile() {
  const { data: user, isLoading } = useQuery<User>({
    queryKey: ["user"],
    queryFn: async () => {
      const res = await fetch("/api/user");
      return res.json();
    },
  });

  const mutation = useMutation({
    mutationFn: async (updatedUser: User) => {
      const res = await fetch("/api/user", {
        method: "PUT",
        body: JSON.stringify(updatedUser),
      });

      return res.json();
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (!user) return <p>User not found</p>;

  return (
    <div>
      <input
        defaultValue={user.name}
        onChange={(e) =>
          mutation.mutate({ ...user, name: e.target.value })
        }
      />
    </div>
  );
}`,

  hook: `import { useQuery, useMutation } from "@tanstack/react-query";

type User = {
  name: string;
  email: string;
};

export function useUser() {
  const query = useQuery<User>({
    queryKey: ["user"],
    queryFn: async () => {
      const res = await fetch("/api/user");
      return res.json();
    },
  });

  const mutation = useMutation({
    mutationFn: async (updatedUser: User) => {
      const res = await fetch("/api/user", {
        method: "PUT",
        body: JSON.stringify(updatedUser),
      });

      return res.json();
    },
  });

  return { query, mutation };
}`,

  component: `import { useUser } from "./useUser";

function UserProfile() {
  const { query, mutation } = useUser();
  const user = query.data;

  if (query.isLoading) return <p>Loading...</p>;
  if (!user) return <p>User not found</p>;

  return (
    <div>
      <input
        defaultValue={user.name}
        onChange={(e) =>
          mutation.mutate({ ...user, name: e.target.value })
        }
      />
    </div>
  );
}`,

  registration: `function validateRegistration(password: string) {
  return password.length >= 8;
}`,

  passwordChange: `function validatePasswordChange(
  currentPassword: string,
  newPassword: string,
) {
  return (
    currentPassword !== newPassword &&
    newPassword.length >= 8
  );
}`,
};
