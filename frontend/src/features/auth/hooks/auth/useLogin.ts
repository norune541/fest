import { useMutation, useQueryClient } from '@tanstack/react-query';
import { login } from '@/common/api/authApi';

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: login,
    onSuccess: ({ accessToken }) => {
      localStorage.setItem('fest_access_token', accessToken);
      queryClient.removeQueries({ queryKey: ['currentUser'] });
    },
  });
}
