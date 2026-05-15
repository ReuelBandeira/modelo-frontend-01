import { To, useLocation, useNavigate } from 'react-router-dom';

export function useSafeNavigate() {
  const navigate = useNavigate();
  const location = useLocation();

  const safeNavigate = (to: string | number, options = {}) => {
    if (typeof to === 'number') {
      navigate(to as To, options);
      return;
    }

    if (typeof to === 'string' && to.startsWith('/')) {
      if (
        location.pathname.startsWith('/timeAndMotion') &&
        !to.startsWith('/timeAndMotion')
      ) {
        if (to === '/') {
          navigate('/timeAndMotion', options);
        } else {
          navigate(`/timeAndMotion${to}`, options);
        }
        return;
      }
    }

    navigate(to, options);
  };

  return safeNavigate;
}
