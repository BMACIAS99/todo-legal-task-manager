import "axios";

declare module "axios" {
  interface AxiosRequestConfig {
    skipSuccessToast?: boolean;
    skipErrorToast?: boolean;
  }
}

export {};
