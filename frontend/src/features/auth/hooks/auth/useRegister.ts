import { useMutation } from '@tanstack/react-query';
import { register } from '@/common/api/authApi';

export function useRegister() {
  return useMutation({
    mutationFn: register,
    onSuccess: ({ accessToken }) => {
      localStorage.setItem('fest_access_token', accessToken);
    },
  });
}
