import { useMutation } from '@tanstack/react-query';
import { login } from '@/common/api/authApi';

export function useLogin() {
  return useMutation({
    mutationFn: login,
    onSuccess: ({ accessToken }) => {
      localStorage.setItem('fest_access_token', accessToken);
    },
  });
}
