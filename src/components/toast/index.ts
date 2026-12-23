import { createElement } from "react";
import { toast, type ExternalToast } from "sonner";
import { ToastCard, type ToastVariant } from "./ToastCard";

export { AppToaster } from "./Toaster";
export { AlertBanner } from "./AlertBanner";

function resolveArgs(
  descriptionOrOptions?: string | ExternalToast,
  extraOptions?: ExternalToast
): { description?: string; options?: ExternalToast } {
  if (typeof descriptionOrOptions === "string") {
    return { description: descriptionOrOptions, options: extraOptions };
  }
  return {
    description:
      typeof descriptionOrOptions?.description === "string"
        ? descriptionOrOptions.description
        : undefined,
    options: descriptionOrOptions,
  };
}

function showToast(
  variant: ToastVariant,
  title: string,
  descriptionOrOptions?: string | ExternalToast,
  extraOptions?: ExternalToast
) {
  const { description, options } = resolveArgs(
    descriptionOrOptions,
    extraOptions
  );

  return toast.custom(
    (id) =>
      createElement(ToastCard, {
        toastId: id,
        variant,
        title,
        description,
      }),
    {
      duration: variant === "loading" ? Infinity : 4000,
      ...options,
    }
  );
}

export const notify = {
  success: (
    title: string,
    descriptionOrOptions?: string | ExternalToast,
    options?: ExternalToast
  ) => showToast("success", title, descriptionOrOptions, options),
  error: (
    title: string,
    descriptionOrOptions?: string | ExternalToast,
    options?: ExternalToast
  ) => showToast("error", title, descriptionOrOptions, options),
  warning: (
    title: string,
    descriptionOrOptions?: string | ExternalToast,
    options?: ExternalToast
  ) => showToast("warning", title, descriptionOrOptions, options),
  info: (
    title: string,
    descriptionOrOptions?: string | ExternalToast,
    options?: ExternalToast
  ) => showToast("info", title, descriptionOrOptions, options),
  urgent: (
    title: string,
    descriptionOrOptions?: string | ExternalToast,
    options?: ExternalToast
  ) => showToast("urgent", title, descriptionOrOptions, options),
  loading: (
    title: string,
    descriptionOrOptions?: string | ExternalToast,
    options?: ExternalToast
  ) => showToast("loading", title, descriptionOrOptions, options),
  dismiss: (id?: string | number) => toast.dismiss(id),
};
