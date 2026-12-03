import { useMutation, useQueryClient } from '@tanstack/react-query';
import { register } from '@/common/api/authApi';

export function useRegister() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: register,
    onSuccess: ({ accessToken }) => {
      localStorage.setItem('fest_access_token', accessToken);
      queryClient.removeQueries({ queryKey: ['currentUser'] });
    },
  });
}
