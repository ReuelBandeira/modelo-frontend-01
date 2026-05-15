import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.VITE_CRONO_API_URL,
});

export const apiSilent = axios.create({
  baseURL: process.env.VITE_CRONO_API_URL,
});

export const apiWorkflow = axios.create({
  baseURL: process.env.VITE_WORKFLOW_API_URL,
});

export const downloadFiles = axios.create({
  baseURL: '',
});

let activeRequests = 0;
let setGlobalLoading: ((state: boolean) => void) | null = null;
const loadingDelay = 100;
let loadingTimer: NodeJS.Timeout | null = null;

export const configureLoading = (
  setLoadingCallback: (state: boolean) => void
) => {
  setGlobalLoading = setLoadingCallback;
};

const showLoader = () => {
  activeRequests++;
  if (activeRequests === 1 && setGlobalLoading) {
    loadingTimer = setTimeout(() => {
      if (activeRequests > 0 && setGlobalLoading) {
        setGlobalLoading(true);
      }
    }, loadingDelay);
  }
};

const hideLoader = () => {
  activeRequests = Math.max(activeRequests - 1, 0);
  if (activeRequests === 0 && setGlobalLoading) {
    if (loadingTimer) {
      clearTimeout(loadingTimer);
      loadingTimer = null;
    }
    setGlobalLoading(false);
  }
};

[api, downloadFiles].map((ap) =>
  ap.interceptors.request.use(
    (config) => {
      showLoader();
      return config;
    },
    (error) => {
      hideLoader();
      return Promise.reject(error);
    }
  )
);

[api, downloadFiles].map((ap) =>
  ap.interceptors.response.use(
    (response) => {
      hideLoader();
      return response;
    },
    (error) => {
      hideLoader();
      return Promise.reject(error);
    }
  )
);

// // Remover após integração com permissões
// api.interceptors.request.use(
//   (config) => {
//     const token = useUserStore.getState().userStore.token;
//     config.headers.Authorization = `Bearer ${token}`;
//     return config;
//   },
//   (error) => {
//     if (error.response) {
//       if (error.response.status === 401) {
//         console.warn('Error token.');
//       }
//     }
//     return Promise.reject(error);
//   }
// );

// apiSilent.interceptors.request.use((config) => {
//   const token = useUserStore.getState().userStore.token;
//   config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });
